// SITE IDENTITY, MENU AND SWITCHES for Sierra Canyon School BOYS basketball.
// Every fact is from research/REPORT.md and research/data.json. Plain JavaScript on purpose:
// vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "sierra-canyon-boys",
  host: "sierra-canyon-boys-hoops.vercel.app",
  school: "Sierra Canyon School",
  schoolShort: "Sierra Canyon",
  mascot: "Trailblazers",
  mascotOne: "Trailblazer",
  sport: "Boys Basketball",
  name: "Sierra Canyon Trailblazers",
  siteName: "Sierra Canyon Trailblazers Boys Basketball",
  town: "Chatsworth, CA",
  address: "20801 Rinaldi Street, Chatsworth, CA 91311",
  gym: "Feinberg Family Gymnasium",
  league: "Mission League",
  leagueShort: "Mission",
  firstSeason: "",                          // no source says when the program started. 2006-07 is only the oldest season on MaxPreps
  season: "2026-27",
  timeZone: "America/Los_Angeles",
  description: "Sierra Canyon Trailblazers boys basketball: schedule and results, roster, five CIF state championships, every season since 2006-07, every playoff game and the alumni playing on.",

  logo: "/logo.png",                        // the school crest, light, for the navy grounds
  logoPaper: "/logo-paper.png",             // the same crest in navy for light sections
  logoShape: "",
  mark: "/mark.png",

  hero: {
    line: "Five CIF state championships",
    photoWide: "/photos/2026-27-team.jpg",
    w: 1600, h: 1067,
    alt: "The 2026-27 Sierra Canyon boys basketball team and staff in two rows at center court, under the championship banners in the gym.",
    caption: "The 2026-27 Trailblazers. Photo: Sierra Canyon School",
  },

  footWord: "TRAILBLAZERS",
  statsName: "Trailblazer Stats",

  // The only athletics account the school links. No account of the program itself is linked from any school page.
  social: [
    { label: "Instagram", handle: "@sierracanyonathletics", url: "https://www.instagram.com/sierracanyonathletics/", by: "school" },
    { label: "Live stream and highlights", handle: "Sierra Canyon on Hudl", url: "https://fan.hudl.com/usa/ca/chatsworth/organization/749/sierra-canyon-high-school", by: "school" },
    { label: "SC Gear Store", handle: "Game One", url: "https://shop.game-one.com/california/chatsworth/sierra-canyon-school-1/athletics", by: "school" },
  ],
  followLine: "The athletics department's Instagram account is the only one the school links for its teams. The live stream and the gear store are the school's own links.",

  sources: ["Sierra Canyon School's own pages and news posts", "the CIF Southern Section record book", "Cal-Hi Sports", "MaxPreps season pages", "Wikipedia and Sports Reference for alumni"],
  photoSources: [],
};

export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
export const look = {
  bar: "mark",
  next: "row",
  banners: "levels",
  roster: "numbers",
  coach: "side",
  spark: "fill",
};

export const grounds = {
  mast: "deep",
  heads: "field",
  foot: "deep",
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true,
    standings: false,       // MaxPreps showed three rows of the Mission League table, and part of a table stays out
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // no 1,000 point list was found on any page
    nextlevel: true, alumni: true,
    rosters: true,          // switches itself off: no past roster is printed
    playoffs: true,
    honors: true,
    rivalry: true,
    jerseys: true,          // switches itself off: no list of numbers beyond this season
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    nextGame: true, countdown: true, lastResult: true, ticker: true, countUp: true, banners: true,
    titlePhoto: true, feature: true, upcoming: true, seasonNumbers: true, leaders: true, roster: true,
    chase: false,           // the coach's count is said in words in its own block, with its source and day
    coach: true, onThisDate: true, alumni: true, press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "2025-26: 30-1" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
    { id: "press", label: "In the Press" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "Championships" },
    { id: "history", label: "Program History" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "rivalry", label: "Head to Head" },
    { id: "honors", label: "Honors" },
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
// The ticker: titles as the school and Cal-Hi Sports count them, and printed facts only.
export const ticker = [
  "5 CIF STATE CHAMPIONSHIPS",
  "STATE CHAMPIONS 2015, 2018, 2019, 2025, 2026",
  "5-0 IN STATE FINALS",
  "6 REGIONAL TITLES",
  "4 CIF SOUTHERN SECTION TITLES",
  "11 LEAGUE TITLES",
  "2026 CIF STATE OPEN DIVISION CHAMPIONS",
  "TRAILBLAZERS",
];

// Big numbers on the home page: each one counts rows a reader can count on this site, or is printed by a source.
export const countUp = [];
export const chase = [];

// The photo beside a big number is a cropped slot, and the pictures here are team photos that must show whole: no feature.
export const homeFeature = null;

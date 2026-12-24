// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Devon Preparatory School boys basketball. Sources are in research/REPORT.md.

export const site = {
  slug: "devon-prep",
  school: "Devon Preparatory School",
  schoolShort: "Devon Prep",
  mascot: "Tide",
  mascotOne: "Tide player",
  sport: "Boys Basketball",
  name: "Devon Prep Tide",
  siteName: "Devon Prep Tide Basketball",
  town: "Devon, PA",
  address: "363 North Valley Forge Road, Devon, PA 19333",
  gym: "Devon Prep Gymnasium",
  league: "Philadelphia Catholic League",
  leagueShort: "PCL",
  division: "",
  classification: "PIAA District 12",
  firstSeason: "",                          // not found in any source, so nothing on the site says "since"
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Devon Prep Tide boys basketball: four PIAA state championships in five years, the 2026-27 schedule and roster, every season on record, the record book and alumni in college. A sample site.",

  logo: "/logo.png",                        // the school's interlocking DP mark, transparent
  logoRatio: 1.337,
  mark: "/mark.png",

  // The label over the season totals. The school's record book starts in 2005-06,
  // so the site never calls that total "all time".
  recordLabel: "Record since 2005-06",
  winsLabel: "Wins since 2005-06",

  hero: {
    layout: "stack",
    line1: "Roll",
    line2: "Tide",
    tags: ["Devon Prep Boys Basketball", "Philadelphia Catholic League"],
    photoWide: "",                          // this site frames the tall photo in an arch instead
    photoTall: "/photos/devon-pit.jpg",
    posTall: "50% 12%",                     // behind the type on phones
    posArch: "50% 0%",                      // inside the arch on wide screens
    alt: "The student section, the Devon Pit, on its feet in the Devon Prep gym",
  },

  footWord: "ROLL TIDE",
  statsName: "Tide Stats",

  // The program's own accounts, then the school's game day links (all from the
  // school's athletics site navigation).
  social: [
    { label: "Instagram", handle: "@devonprepbball", url: "https://www.instagram.com/devonprepbball/" },
    { label: "X", handle: "@DevonPrepBBall", url: "https://x.com/DevonPrepBBall" },
    { label: "Devon Prep Athletics on Instagram", handle: "@athletics_devon", url: "https://www.instagram.com/athletics_devon/" },
    { label: "Devon Prep Athletics on YouTube", handle: "@DevonAthletics", url: "https://www.youtube.com/@DevonAthletics" },
    { label: "Live stream", handle: "Devon Prep on the NFHS Network", url: "https://www.nfhsnetwork.com/schools/devon-preparatory-school-devon-pa/" },
    { label: "Tickets", handle: "The school's online box office", url: "https://events.hometownticketing.com/boxoffice/devonprep/entity/schools/1" },
    { label: "The school's athletics site", handle: "dpathletics.org", url: "https://www.dpathletics.org/" },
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
    rivalry: false,         // no source gives a series record
    jerseys: false,         // only the current roster has published numbers
    camps: true, store: true, sponsors: false, support: true,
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
    { id: "thousand", label: "1,000 Point Club" },
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    
    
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
    
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
export const ticker = [
  "4 PIAA STATE CHAMPIONSHIPS",
  "2022 CLASS 3A STATE CHAMPIONS",
  "2024 CLASS 3A STATE CHAMPIONS",
  "2025 CLASS 4A STATE CHAMPIONS",
  "2026 CLASS 4A STATE CHAMPIONS",
  "THREE STRAIGHT STATE TITLES",
  "9 DISTRICT TITLES",
  "ROLL TIDE",
];

// countUp: every number is counted from a data file (titles.js, records.js, alumni.js).
export const countUp = [
  { n: 4, suffix: "", label: "State championships" },
  { n: 9, suffix: "", label: "District titles" },
  { n: 3, suffix: "", label: "League titles" },
  { n: 7, suffix: "", label: "1,000 point scorers" },
  { n: 5, suffix: "", label: "Alumni in college now" },
];

// chase: only counts no source disputes. (No career win total is published for
// the head coach, so there is no wins bar.)
export const chase = [
  { now: 4, goal: 5, label: "State championships", note: "2022, 2024, 2025 and 2026. Chasing No. 5", href: "/championships", steps: true },
  { now: 3, goal: 4, label: "State titles in a row", note: "Three straight trips to Hershey ended with the trophy. A fourth would be the next one", href: "/championships", steps: true },
  { now: 9, goal: 10, label: "District titles", note: "Seven in District 1, two in District 12. Chasing No. 10", href: "/championships", steps: true },
];

// One photo beside one big number. The photo is the whole 2026 team, shown whole.
export const homeFeature = {
  kicker: "Three straight",
  big: "4 in 5",
  title: "Four state titles in five years",
  text: "The Tide won PIAA Class 3A championships in 2022 and 2024 and Class 4A championships in 2025 and 2026, all four at the Giant Center in Hershey. The 2026 team went into the state bracket as the No. 4 seed from District 12 and won five straight.",
  photo: "/photos/team-2026-champions.jpg",
  pos: "50% 50%",
  alt: "The 2026 Devon Prep team with the PIAA Class 4A championship trophy at the Giant Center",
  caption: "Hershey, March 19, 2026",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "The 2025-26 season", href: "/lastseason" }],
};

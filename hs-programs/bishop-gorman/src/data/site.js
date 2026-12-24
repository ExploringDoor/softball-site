// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Every fact below comes from research/REPORT.md.

export const site = {
  slug: "bishop-gorman",
  school: "Bishop Gorman High School",
  schoolShort: "Bishop Gorman",
  mascot: "Gaels",
  mascotOne: "Gael",
  sport: "Boys Basketball",
  name: "Bishop Gorman Gaels",
  siteName: "Bishop Gorman Gaels Basketball",
  town: "Las Vegas, Nevada",
  address: "5959 S. Hualapai Way, Las Vegas, NV 89148",
  gym: "Bishop Gorman High School",         // the gym the school calls the House of Glory
  league: "NIAA Class 5A, Southern League",
  leagueShort: "5A Southern",
  division: "",
  classification: "NIAA Class 5A",
  firstSeason: "",                          // not found in any source
  allTimeKnown: false,                      // full records exist only from 2005-06 on, so no "all time wins" number is shown
  season: "2026-27",
  timeZone: "America/Los_Angeles",
  description: "Bishop Gorman Gaels boys basketball: schedule, roster, 24 Nevada state championships, every season on record, the record book and alumni. A sample site, not the school's official site.",

  logo: "/logo.png",                        // the BG monogram cut from the school's own header logo
  logoRatio: 1.04,
  mark: "/mark.png",

  hero: {
    layout: "split",
    line1: "House of",
    line2: "Glory",
    tags: ["24 Nevada State Championships", "2026 Tarkanian Classic Champions"],
    photoWide: "/photos/2025-state-champions-banner.jpg",
    photoTall: "/photos/2026-27-team.jpg",   // phones: the school's official team photo, shown whole across the top
    posWide: "50% 34%",
    posTall: "50% 0%",
    alt: "The Gaels and the Gorman cheer team with the 2025 Nevada state champions banner at Cox Pavilion",
  },

  footWord: "HOUSE OF GLORY",

  statsName: "Gaels Stats",

  social: [
    { label: "Instagram", handle: "@gormanhoops", url: "https://www.instagram.com/gormanhoops/" },
    { label: "X", handle: "@gormanhoops", url: "https://x.com/gormanhoops" },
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
    thousand: false, nextlevel: true, alumni: true,
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: false,         // no source lists past jersey numbers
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
    { id: "thousand", label: "1,000 Point Club" },
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "rivalry", label: "Rivals and Head to Head" },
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
// ticker: every line is in research/REPORT.md.
export const ticker = [
  "24 STATE CHAMPIONSHIPS",
  "THE MOST IN NEVADA HISTORY",
  "NINE STRAIGHT, 2012 TO 2020",
  "2026 TARKANIAN CLASSIC CHAMPIONS",
  "COACH RICE: 15 STATE TITLES",
  "NEVADA'S WINNINGEST BOYS COACH",
  "5 MCDONALD'S ALL AMERICANS",
  "5 NBA PLAYERS",
  "2024 AND 2025 5A STATE CHAMPIONS",
  "HOUSE OF GLORY",
];

// countUp: n may be a number, or calc: "coachWins" to use the head coach's
// career wins (NIAA record book through 2025-26 plus this season's finals).
export const countUp = [
  { n: 24, label: "State championships" },
  { calc: "coachWins", label: "Career wins for Coach Rice" },
  { n: 9, label: "Straight state titles, 2012 to 2020" },
  { n: 5, label: "NBA players" },
  { n: 5, label: "McDonald's All Americans" },
];

// chase: milestone bars. calc: "coachWins" fills now from the live count.
export const chase = [
  { calc: "coachWins", goal: 700, label: "Coach Rice career wins", noteTail: "Already the most by a boys coach in Nevada history.", href: "/coach" },
  { now: 24, goal: 25, label: "State championships", note: "Chasing No. 25. No Nevada program has more than 24.", href: "/championships", steps: true },
  { now: 15, goal: 16, label: "State titles for Coach Rice", note: "Fifteen in 24 seasons, the state record for a boys coach.", href: "/coach", steps: true },
];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "In the rafters",
  big: "24",
  title: "More state championships than any program in Nevada",
  text: "The first came in 1962. Nine came in a row from 2012 to 2020, a Nevada record that matched the national one. The two newest, in 2024 and 2025, made it 24, seven clear of the next school in the NIAA record book.",
  photo: "/photos/2025-state-champions-banner.jpg",
  pos: "50% 36%",
  alt: "The 2025 Gaels and cheer team with the Nevada State Champions 5A Boys Basketball 2024-2025 banner",
  caption: "State champions, February 2025",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "Every season", href: "/seasons" }],
};

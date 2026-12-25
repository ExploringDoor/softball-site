// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// St. Paul VI Catholic boys basketball. Every fact is sourced in research/REPORT.md.

export const site = {
  slug: "paul-vi",
  school: "St. Paul VI Catholic High School",
  schoolShort: "Paul VI",
  mascot: "Panthers",
  mascotOne: "Panther",
  sport: "Boys Basketball",
  name: "Paul VI Panthers",
  siteName: "PVI Hoops: Paul VI Panthers Boys Basketball",
  town: "Chantilly, VA",
  address: "42341 Braddock Road, Chantilly, VA 20152",
  gym: "Panther Athletic Center",
  league: "Washington Catholic Athletic Conference",
  leagueShort: "WCAC",
  division: "",
  classification: "VISAA Division I",
  firstSeason: "",                          // the first varsity season is not published anywhere we could find
  founded: 1983,                            // the school opened in 1983
  recordsSince: "2005-06",                  // first season with a published record. Every total on the site carries this label
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Sample program site for St. Paul VI Catholic boys basketball: schedule, roster, every season since 2005-06, championships, records and alumni.",

  logo: "/logo.png",
  logoRatio: 1.127,
  mark: "/mark.png",

  hero: {
    layout: "split",
    line1: "PVI",
    line2: "Hoops",
    tags: ["St. Paul VI Catholic Boys Basketball", "Defending national champions"],
    photoWide: "/photos/hero-gym.jpg",      // the home gym and its banner row, cropped from the program's own clinic post of January 2024
    photoTall: "",
    posWide: "50% 30%",
    posTall: "50% 30%",
    alt: "The Paul VI home gym with the championship banners on the far wall",
  },

  // Shown in the hero beside this season's record. Time stamped on purpose: update or clear it when the poll moves.
  ranking: { rank: "No. 1", where: "in the nation", by: "MaxPreps", asOf: "2026-12-24" },

  footWord: "PVI HOOPS",

  statsName: "Panther Stats",

  social: [
    { label: "Instagram", handle: "@pvihoops", url: "https://www.instagram.com/pvihoops/" },
    { label: "X", handle: "@PVIHoops", url: "https://x.com/PVIHoops" },
    { label: "Live stream", handle: "PVI Sports on Hudl", url: "https://fan.hudl.com/usa/va/chantilly/organization/5003/paul-vi-high-school" },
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
    jerseys: true,          // who wore it. Needs src/data/jerseys.js with real numbers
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
    { id: "rivalry", label: "Head to Head" },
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
  "2026 MaxPreps National Champions",
  "9 VISAA State Titles",
  "6 WCAC Championships",
  "2024 MaxPreps National Champions",
  "Three Straight WCAC Titles",
  "2025 City of Palms Champions",
  "2026 'Iolani Classic Champions",
  "2026 Naismith Player and Coach of the Year",
  "3 Bass Pro Tournament of Champions Titles",
  "PVI Hoops",
];

// countUp: leave [] and the site builds it from the data (titles by level, all
// time wins, head coach wins, players in college). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for head coach wins, all time wins
// and the next title of each level. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Defending national champions",
  big: "33-3",
  title: "No. 1 at the finish, twice in three years",
  text: "The 2025-26 Panthers finished No. 1 in the final MaxPreps Top 25, won a third straight WCAC title in double overtime, took the VISAA Division I championship and won the City of Palms Classic. Jordan Smith Jr. and Glenn Farello swept the Naismith player and coach awards. The 2023-24 team finished No. 1 too.",
  photo: "/photos/titles/2026-state-champions-team.jpg",
  whole: true,                              // a whole team photo: shown at its own shape, never cropped
  pos: "50% 30%",
  alt: "The 2025-26 Panthers with the VISAA Division I championship trophy",
  caption: "State champions, Feb. 28, 2026. Photo: St. Paul VI Catholic High School",
  buttons: [{ label: "The 2025-26 season", href: "/lastseason" }, { label: "Championships", href: "/championships" }],
};

// SITE IDENTITY, MENU AND SWITCHES for Father Judge Crusaders boys basketball.
// Every fact here is sourced in research/REPORT.md. Plain JavaScript on purpose:
// vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "father-judge",
  school: "Father Judge High School",
  schoolShort: "Father Judge",
  mascot: "Crusaders",
  mascotOne: "Crusader",
  sport: "Boys Basketball",
  name: "Father Judge Crusaders",
  siteName: "Father Judge Crusaders Basketball",
  town: "Philadelphia, PA",
  address: "3301 Solly Avenue, Philadelphia, PA 19136",
  gym: "Bill Fox Jr. Gymnasium",
  league: "Philadelphia Catholic League",
  leagueShort: "PCL",
  division: "",
  classification: "PIAA District 12, Class 6A",
  firstSeason: "1955-56",
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Father Judge Crusaders boys basketball: schedule, roster, all 71 seasons, five Catholic League titles, the 2025 state championship, the record book and Crusaders in college.",

  logo: "/logo.png",
  logoRatio: 0.877,
  mark: "/mark.png",

  hero: {
    layout: "split",
    line1: "Judge",
    line2: "Hoops",
    tags: ["Father Judge Boys Basketball", "2025 PIAA 6A State Champions", "Catholic League Champions 2025 and 2026"],
    photoWide: "/photos/hero-wide.jpg",
    photoTall: "/photos/hero-tall.jpg",
    posWide: "38% 22%",
    posTall: "50% 12%",
    alt: "A Father Judge player holds a basketball at arm's length at the 2026-27 media day",
  },

  footWord: "SOLLY AVENUE",
  statsName: "Crusader Stats",

  social: [
    { label: "Instagram", handle: "@fjhoops", url: "https://www.instagram.com/fjhoops/" },
    { label: "X", handle: "@fjhoops", url: "https://x.com/fjhoops" },
    { label: "Father Judge Athletics on Instagram", handle: "@fjathletics", url: "https://www.instagram.com/fjathletics" },
    { label: "Father Judge Athletics on X", handle: "@FJAthletics", url: "https://twitter.com/FJAthletics" },
    { label: "Watch home games", handle: "NFHS Network", url: "https://www.nfhsnetwork.com/schools/father-judge-high-school-philadelphia-pa/" },
  ],
};

// The footer credit.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// Switches. standings: no league table is published in one place. jerseys: no
// confirmed numbers this season. sponsors: the program lists none.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rivalry: true,
    jerseys: false,
    scorers: true, honors: true,
    camps: true, store: true, sponsors: false, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true, lastResult: true, ticker: true, countUp: true, chase: true,
    banners: true, feature: true, upcoming: true, onThisDate: true, alumni: true,
    press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
};

export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "2025-26 Recap" },
    { id: "press", label: "In the Press" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "coach", label: "Coach Roantree" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "records", label: "Record Book" },
    { id: "thousand", label: "1,000 Point Club" },
    { id: "scorers", label: "Every Scorer" },
    { id: "honors", label: "All-Catholic" },
    { id: "rivalry", label: "Playoff Head to Head" },
    { id: "alumni", label: "All Time Greats" },
    { id: "nextlevel", label: "Next Level" },
  ]},
  { label: "Team Room", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
    { id: "alerts", label: "Game Alerts" },
  ]},
  { label: "More", children: [
    { id: "support", label: "6th Man Club" },
    { id: "camps", label: "Camps and Clinics" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "contact", label: "Contact" },
  ]},
];

// Home page words. All written by hand so that no counted or disputed number
// (the 2024-25 record, career and all time win totals) reaches the home page.
export const ticker = [
  "2025 PIAA CLASS 6A STATE CHAMPIONS",
  "CATHOLIC LEAGUE CHAMPIONS 1975, 1977, 1998, 2025, 2026",
  "BACK TO BACK AT THE PALESTRA",
  "13 CATHOLIC LEAGUE FINALS",
  "SINCE 1955",
  "BILL FOX JR. GYMNASIUM",
  "SIX CRUSADERS IN DIVISION I",
  "SOLLY AVENUE",
];

export const countUp = [
  { n: 5, label: "Catholic League titles" },
  { n: 1, label: "State championship" },
  { n: 13, label: "Catholic League finals" },
  { n: 71, label: "Seasons in the books" },
  { n: 6, label: "Crusaders in Division I" },
];

export const chase = [
  { now: 2, goal: 3, label: "Catholic League titles in a row", note: "2025 and 2026 are up. No Judge team has won three straight.", href: "/championships", steps: true },
  { now: 5, goal: 6, label: "Catholic League titles", note: "Chasing No. 6", href: "/championships", steps: true },
  { now: 1, goal: 2, label: "State championships", note: "Chasing No. 2", href: "/championships", steps: true },
  { now: 44, goal: 50, label: "Catholic League playoff wins", note: "6 wins from 50, counted game by game since 1958", href: "/rivalry" },
];

export const homeFeature = {
  kicker: "Back to back",
  big: "55-52",
  title: "Sixth seed. Same banner.",
  text: "Father Judge was 4-8 at one point last winter. On Feb. 22, 2026 the Crusaders beat Neumann-Goretti at the Palestra for a second straight Catholic League title, one year after ending a 27 year wait and winning the first state championship in school history.",
  photo: "/photos/squad-scoreboard.jpg",
  pos: "50% 30%",
  alt: "Father Judge players stand under the scoreboard in Bill Fox Jr. Gymnasium",
  caption: "The 2026-27 Crusaders in Bill Fox Jr. Gymnasium",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "2025-26, game by game", href: "/lastseason" }],
};

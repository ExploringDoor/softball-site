// SITE IDENTITY, MENU AND SWITCHES for Westtown School girls basketball.
// Every fact here is in research/REPORT.md with its source. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "westtown-girls",
  school: "Westtown School",
  schoolShort: "Westtown",
  mascot: "Moose",                          // plural and singular are the same word
  mascotOne: "Moose",
  sport: "Girls Basketball",
  brandSub: "Girls Basketball",             // second line of the top bar (the boys site says Boys Basketball)
  name: "Westtown Moose",
  siteName: "Westtown Moose Girls Basketball",
  town: "West Chester, PA",
  address: "975 Westtown Road, West Chester, PA 19382",
  gym: "Coach Downey Court",
  league: "Friends Schools League",
  leagueShort: "FSL",
  division: "",
  classification: "Pennsylvania Independent Schools Athletic Association (PAISAA)",
  firstSeason: "",                          // not found in any source
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Westtown School girls basketball: schedule, roster, every season on record, 8 Friends Schools League titles, 4 PAISAA state championships, the record book and the alumni playing in college right now.",

  logo: "/moose.png",                       // the school's moose athletics mark, background removed
  logoRatio: 0.96,
  mark: "/mark.png",

  hero: {
    layout: "stack",
    line1: "Go",
    line2: "'Town",
    tags: ["Westtown School Girls Basketball", "4 straight state titles, 2022 to 2025", "8 Friends Schools League titles"],
    photoWide: "/photos/fsl-2026-champions.jpg",
    photoTall: "",
    posWide: "100% 50%",
    posTall: "50% 20%",
    alt: "The 2025-26 Westtown team with medals and the Friends Schools League champions sign at La Salle University",
  },

  footWord: "GO 'TOWN",
  statsName: "Moose Stats",

  social: [
    { label: "Instagram", handle: "@westtowngirlsbasketball", url: "https://www.instagram.com/westtowngirlsbasketball/" },
    { label: "Westtown Athletics on Instagram", handle: "@westtown_athletics", url: "https://www.instagram.com/westtown_athletics/" },
    { label: "Watch live", handle: "Westtown School on Hudl", url: "https://fan.hudl.com/usa/pa/westtown/organization/21891/westtown-school-high-school/teams" },
    { label: "X", handle: "@WTGirlsBball", url: "https://x.com/WTGirlsBball" },
    { label: "The school's team page", handle: "westtown.edu", url: "https://www.westtown.edu/athletic-schedule/basketball-girls-varsity/" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true,
    standings: false,       // league play starts Jan. 5, 2027: nothing to show yet
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rivalry: true,          // counted from the game by game pages, 2019-20 on
    jerseys: false,         // no source lists who wore which number
    camps: true,            // the team's own skills clinic, Jan. 18, 2027
    store: true,
    sponsors: false,        // the program lists no sponsors
    support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true, lastResult: true, ticker: true, countUp: true, chase: true,
    banners: true, feature: true, upcoming: true, onThisDate: true, alumni: true,
    press: true,
    photoWall: false,       // the team photos are shown whole in the hero, the feature and the gallery
    teamRoom: true,
  },
  editNote: true,
};

// ─── Menu ────────────────────────────────────────────────────
// An item with href instead of id is a plain link that leaves this site.
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "2025-26 Recap" },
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
    { id: "rivalry", label: "Head to Head" },
    { id: "alumni", label: "All Time Greats" },
  ]},
  { id: "nextlevel", label: "Next Level" },
  { label: "Team Room", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
    { id: "alerts", label: "Game Alerts" },
  ]},
  { label: "More", children: [
    { id: "camps", label: "Skills Clinic" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "contact", label: "Contact" },
    { href: "https://westtown-boys-hoops.vercel.app/", label: "Boys Basketball" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// Written by hand so that nothing on the home page claims an "all time" total:
// season records were found only from 2000-01 on.
export const ticker = [
  "4 STRAIGHT PAISAA STATE TITLES, 2022 TO 2025",
  "8 FRIENDS SCHOOLS LEAGUE TITLES",
  "2026 FRIENDS SCHOOLS LEAGUE CHAMPIONS",
  "SIX LEAGUE TITLES IN A ROW",
  "14 ALUMNI PLAYING IN COLLEGE",
  "NATIONAL SEMIFINALS, 2023 AND 2025",
  "GO 'TOWN",
];

export const countUp = [
  { n: 4, label: "PAISAA state titles, 2022 to 2025" },
  { n: 8, label: "Friends Schools League titles" },
  { n: 14, label: "Alumni playing in college" },
  { n: 4, label: "Gatorade state player of the year awards since 2022" },
  { n: 1746, label: "Career points, Jordyn Palmer, through 2025-26" },
];

export const chase = [
  { now: 4, goal: 5, label: "PAISAA state titles", note: "2022, 2023, 2024, 2025. Chasing No. 5.", href: "/championships", steps: true },
  { now: 8, goal: 9, label: "Friends Schools League titles", note: "Six in a row. Chasing No. 9.", href: "/championships", steps: true },
  { now: 1746, goal: 2000, label: "Jordyn Palmer career points", note: "1,746 through her junior season (Gatorade, March 2026). This season's points are not added yet.", href: "/records" },
];

// One photo beside one big number.
export const homeFeature = {
  kicker: "Four in a row",
  big: "4",
  title: "State champions in 2022, 2023, 2024 and 2025",
  text: "The first one came down to a basket with 31 seconds left, 51-50 over Penn Charter. The third was a 76-24 final. The fourth, in March 2025, finished 71-47 at Hagan Arena.",
  photo: "/photos/paisaa-2025-champions.jpg",
  pos: "50% 30%",
  alt: "The 2024-25 Westtown team and coaches with the PAISAA girls basketball champions plaque",
  caption: "PAISAA champions, March 2, 2025",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "Every season", href: "/seasons" }],
};

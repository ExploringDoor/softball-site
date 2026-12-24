// SITE IDENTITY, MENU AND SWITCHES for Westtown School boys basketball.
// Every fact here is in research/REPORT.md with its source. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "westtown-boys",
  school: "Westtown School",
  schoolShort: "Westtown",
  mascot: "Moose",                          // plural and singular are the same word
  mascotOne: "Moose",
  sport: "Boys Basketball",
  brandSub: "Boys Basketball",              // second line of the top bar (the girls site says Girls Basketball)
  name: "Westtown Moose",
  siteName: "Westtown Moose Boys Basketball",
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
  description: "Westtown School boys basketball: schedule, roster, 25 seasons game by game, 11 Friends Schools League titles, 4 PAISAA state championships, the record book and the alumni playing in the pros and in college.",

  logo: "/moose.png",                       // the school's moose athletics mark, background removed
  logoRatio: 0.96,
  mark: "/mark.png",

  hero: {
    layout: "stack",
    line1: "Go",
    line2: "'Town",
    tags: ["Westtown School Boys Basketball", "11 Friends Schools League titles", "4 PAISAA state championships"],
    photoWide: "/photos/fsl-2026-champions.jpg",
    photoTall: "",
    posWide: "100% 50%",
    posTall: "50% 20%",
    alt: "The 2025-26 Westtown team and coaches behind the Friends Schools League champions sign at La Salle University",
  },

  footWord: "GO 'TOWN",
  statsName: "Moose Stats",

  social: [
    { label: "Instagram", handle: "@westtown_boysbasketball", url: "https://www.instagram.com/westtown_boysbasketball/" },
    { label: "X", handle: "@Westtownhoops", url: "https://x.com/Westtownhoops" },
    { label: "Westtown Athletics on Instagram", handle: "@westtown_athletics", url: "https://www.instagram.com/westtown_athletics/" },
    { label: "Watch live", handle: "Westtown School on Hudl", url: "https://fan.hudl.com/usa/pa/westtown/organization/21891/westtown-school-high-school/teams" },
    { label: "The school's team page", handle: "westtown.edu", url: "https://www.westtown.edu/athletic-schedule/basketball-boys-varsity/" },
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
    rivalry: true,          // counted from the game by game pages
    jerseys: false,         // no source lists who wore which number
    camps: true,            // sample sign up; the staff's real Jan. 2 clinic is named in the intro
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
    { id: "camps", label: "Camps and Clinics" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "contact", label: "Contact" },
    { href: "https://westtown-girls-hoops.vercel.app/", label: "Girls Basketball" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// Written by hand so that nothing on the home page claims an "all time" total
// or a coach's career total: season records were found only from 2000-01 on
// and no source prints a career record. Every number here is counted in
// titles.js, records.js or alumni.js.
export const ticker = [
  "11 FRIENDS SCHOOLS LEAGUE TITLES",
  "4 PAISAA STATE CHAMPIONSHIPS",
  "2026 FRIENDS SCHOOLS LEAGUE CHAMPIONS",
  "FOUR FIRST ROUND NBA DRAFT PICKS",
  "EIGHT STRAIGHT LEAGUE TITLE SEASONS, 2014 TO 2022",
  "32-2 IN 2016-17",
  "21 ALUMNI ON PRO AND COLLEGE ROSTERS",
  "GO 'TOWN",
];

export const countUp = [
  { n: 11, label: "Friends Schools League titles" },
  { n: 4, label: "PAISAA state championships" },
  { n: 4, label: "First round NBA draft picks" },
  { n: 21, label: "Alumni on pro and college rosters" },
  { n: 3, label: "McDonald's All-Americans" },
];

export const chase = [
  { now: 11, goal: 12, label: "Friends Schools League titles", note: "1986, 2012, 2014 to 2020, 2022, 2026. Chasing No. 12.", href: "/championships", steps: true },
  { now: 4, goal: 5, label: "PAISAA state championships", note: "2016, 2017, 2020, 2022. Chasing No. 5.", href: "/championships", steps: true },
  { now: 4, goal: 5, label: "First round NBA draft picks", note: "Papagiannis 2016, Bamba 2018, Reddish 2019, Lively 2023.", href: "/nextlevel", steps: true },
];

// One photo beside one big number.
export const homeFeature = {
  kicker: "2026-27",
  big: "3-0",
  title: "A sweep of the Westtown Invitational",
  text: "Garden State Academy, Rocktop Academy and Phelps Prep in three nights on Coach Downey Court, Nov. 12 to 14, 2026. The Moose host the event every November.",
  photo: "/photos/media-day-2026-group.jpg",
  pos: "50% 20%",
  alt: "Seven Westtown players in white home uniforms at media day, December 2026",
  caption: "Media day, December 2026",
  buttons: [{ label: "Schedule and results", href: "/schedule" }, { label: "Roster", href: "/roster" }],
};

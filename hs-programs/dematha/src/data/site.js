// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// DeMatha Stags. Facts come from research/REPORT.md.

export const site = {
  slug: "dematha",
  school: "DeMatha Catholic High School",
  schoolShort: "DeMatha",
  mascot: "Stags",
  mascotOne: "Stag",
  sport: "Boys Basketball",
  name: "DeMatha Stags",
  siteName: "DeMatha Stags Basketball",
  town: "Hyattsville, Maryland",
  address: "4313 Madison Street, Hyattsville, MD 20781",
  gym: "Looney Convocation Center",
  league: "Washington Catholic Athletic Conference",
  leagueShort: "WCAC",
  division: "",
  classification: "Maryland Private Schools",
  firstSeason: "",                          // first season unknown: the record on this site starts in 1956-57
  season: "2026-27",
  timeZone: "America/New_York",
  description: "DeMatha Stags boys basketball: schedule, roster, every season since 1956-57, 41 conference championships, every Morgan Wootten roster, and Stags in college and the pros.",

  logo: "/logo.png",                        // the program's interlocking DM, transparent
  logoRatio: 1.59,
  mark: "/mark.png",

  hero: {
    layout: "split",
    line1: "DeMatha",
    line2: "Stags",
    tags: ["Hyattsville, Maryland", "41 conference championships", "Two Naismith Hall of Famers"],
    photoWide: "/photos/hero-gym.jpg",
    photoTall: "/photos/hero-tall.jpg",
    posWide: "50% 30%",
    posTall: "50% 20%",
    alt: "Head coach Mike G. Jones III seated at midcourt in the DeMatha gym",
  },

  footWord: "ONE DEMATHA",
  statsName: "Stags Stats",

  social: [
    { label: "Instagram", handle: "@demathahoops_official", url: "https://www.instagram.com/demathahoops_official/" },
    { label: "X", handle: "@DeMathaHoops", url: "https://x.com/DeMathaHoops" },
    { label: "The Stagline, the school paper", handle: "demathastagline.com", url: "https://demathastagline.com/" },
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
    thousand: true, nextlevel: true, alumni: true, rosters: true,
    rivalry: false,         // no source gives a series record
    jerseys: false,         // no historical numbers found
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
    { id: "rosters", label: "Every Wootten Roster" },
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
  "41 CONFERENCE CHAMPIONSHIPS", "22 CITY TITLE GAME WINS", "27 ALHAMBRA INVITATIONAL TITLES", "5 MARYLAND PRIVATE SCHOOLS TITLES",
  "1,274 WINS UNDER MORGAN WOOTTEN", "24 NBA AND ABA PLAYERS", "12 McDONALD'S ALL-AMERICANS", "TWO NAISMITH HALL OF FAMERS",
  "28-0 IN 1978", "30-0 IN 1991", "ONE DEMATHA",
];

// countUp: leave [] and the site builds it from the data (titles by level, all
// time wins, head coach wins, players in college). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 41, label: "Conference championships" },
  { n: 27, label: "Alhambra titles" },
  { n: 22, label: "City Title Game wins" },
  { n: 24, label: "NBA and ABA players" },
  { n: 12, label: "McDonald's All-Americans" },
];

// chase: leave [] and the site builds bars for head coach wins, all time wins
// and the next title of each level. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500" }
// Built in src/lib/derive.js from the data (see chaseItems there): the coach's wins at
// DeMatha, wins since 1956-57, and the next conference and state title.
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Since 1956",
  big: "1,274-192",
  title: "Forty six seasons under Morgan Wootten",
  text: "He never had a losing season, won 33 conference championships and coached two unbeaten teams. Every one of his 46 rosters is on this site, with the college each player went on to.",
  photo: "/photos/two-coaches.jpg",
  pos: "50% 12%",
  alt: "Mike Jones and Mike G. Jones III standing under the 22 Washington, DC City Titles banner in the DeMatha gym",
  caption: "Two head coaches, one banner. Summer 2022",
  buttons: [{ label: "Program history", href: "/history" }, { label: "Every Wootten roster", href: "/rosters" }, { label: "Championships", href: "/championships" }],
};

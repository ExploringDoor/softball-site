// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read from here and never
// hold a program fact of their own. Plain JavaScript on purpose: vite.config.js imports this file to
// fill in index.html at build time. Facts: research/data.json (identity, social).

export const site = {
  slug: "orchard-lake-st-marys",
  host: "olsm-eaglets-hoops.vercel.app",
  school: "Orchard Lake St. Mary's Preparatory",
  schoolShort: "St. Mary's",
  mascot: "Eaglets",
  mascotOne: "Eaglet",
  sport: "Boys Basketball",
  name: "St. Mary's Eaglets",
  siteName: "Orchard Lake St. Mary's Eaglets Basketball",
  town: "Orchard Lake, Michigan",
  address: "3535 Commerce Road, Orchard Lake, MI 48324",
  gym: "Dombrowski Fieldhouse",
  league: "Catholic High School League, Central Division",
  leagueShort: "CHSL",
  firstSeason: "",                          // no source says when the program started
  season: "2026-27",
  timeZone: "America/Detroit",
  description: "Schedule, roster, five state championships, every season on record, playoff games, records and alumni of Orchard Lake St. Mary's Eaglets boys basketball.",

  logo: "/logo.png",                        // the school's athletics monogram, outside white removed. Reads on dark, red and light
  logoPaper: "",
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    line: "Five state championships: 1933, 1978, 1982, 2000 and 2024.",
    photo: "/photos/2024-team.jpg", w: 1200, h: 644,
    alt: "Sixteen players in red Eaglets uniforms, with coaches and staff beside them, under the League Champs wall of the school gym",
    caption: "Under the League Champs wall. The school captions this photo \"2024 Basketball Team\". Photo: St. Mary's Preparatory.",
  },

  // Big faint word across the footer.
  footWord: "EAGLETS",

  // Name of the stats tool on the Team Room pages.
  statsName: "Eaglet Stats",

  // The athletic department's accounts, as linked from the school's athletics site. No basketball
  // account is linked from any school page.
  social: [
    { label: "X", handle: "@olsmathletics", url: "https://twitter.com/olsmathletics", by: "school" },
    { label: "Instagram", handle: "@olsmathletics", url: "https://instagram.com/Olsmathletics", by: "school" },
    { label: "Facebook", handle: "St. Mary's athletics", url: "https://facebook.com/100044487825193", by: "school" },
  ],
  followLine: "Scores and news from the athletic department's accounts, the ones the school's athletics site links.",

  sources: ["the school's athletics site", "the Michigan High School Athletic Association", "MaxPreps", "Wikipedia"],
  photoSources: [],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
export const look = {
  bar: "paper",             // logo and name in the top bar (on the dark ground, see grounds.mast)
  next: "row",
  banners: "rafters",
  roster: "numbers",        // no player portraits are published
  coach: "side",
  spark: "line",            // the second color is white: outlined, never a white fill
};

// ─── Color grounds of the frame ──────────────────────────────
export const grounds = {
  mast: "deep",             // top bar and menu
  heads: "field",           // heading of every inner page: the red
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true,
    standings: false,       // the league's own table could not be read, and part of a table stays out
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // only two career totals are in print: they stand in the record book, not as a "club" of two
    nextlevel: true, alumni: true,
    rosters: true, playoffs: true, honors: true, rivalry: true, jerseys: true,
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    nextGame: true, countdown: true, lastResult: true, ticker: true, countUp: true, banners: true,
    titlePhoto: true, feature: true, upcoming: true, seasonNumbers: true, leaders: true, roster: true,
    chase: true, coach: true, onThisDate: true, alumni: true, press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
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
// The ticker: the five state titles with their classes, the finals count the MHSAA prints, and the
// two lines the school itself prints. No win total: no source prints one.
export const ticker = ["5 STATE CHAMPIONSHIPS", "1933 CLASS C", "1978 CLASS D", "1982 CLASS C", "2000 CLASS B", "2024 DIVISION 1", "7 MHSAA FINALS", "HOME OF THE EAGLETS", "GOD. FAMILY. ST. MARY'S."];

// Not used on this home page: no printed win totals to count up, no milestone in reach that a source dates.
export const countUp = [];
export const chase = [];

// One photo beside one big number.
export const homeFeature = {
  kicker: "Eaglets in college",
  big: "1,970",
  title: "Trey McKenney, Michigan",
  text: "He left St. Mary's in 2025 with 1,970 points, the school record, as Michigan's Mr. Basketball. In the 2024 state final he scored 32 and made all 14 of his free throws. As a Michigan sophomore he is averaging 16.6 points through December 30, and had 16 points, 9 rebounds and 5 assists in his last game, an 86-61 win over Toledo.",
  photo: "/photos/alumni/trey-mckenney-michigan-6.jpg", w: 763, h: 1000,
  pos: "50% 12%",
  alt: "Trey McKenney, in Michigan's navy uniform, holds the ball in both hands and looks at the basket",
  caption: "Trey McKenney for Michigan at Northwestern, Feb. 11, 2026. Photo: TonyTheTiger, CC0",
  from: "commons", author: "TonyTheTiger", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", url: "https://commons.wikimedia.org/wiki/File:20260211_Trey_McKenney_06.jpg",
  buttons: [{ label: "Eaglets in college", href: "/nextlevel" }, { label: "Record book", href: "/records" }],
};

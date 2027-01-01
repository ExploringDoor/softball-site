// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Saint John Vianney High School girls basketball, Holmdel, New Jersey.

export const site = {
  slug: "st-john-vianney",
  host: "sjv-lancers-hoops.vercel.app",
  school: "Saint John Vianney High School",
  schoolShort: "St. John Vianney",           // as the jerseys read
  mascot: "Lady Lancers",                    // what the girls program calls itself (roster graphic, Nov. 2026 flyer)
  mascotOne: "Lady Lancer",
  sport: "Girls Basketball",
  name: "St. John Vianney Lady Lancers",
  siteName: "St. John Vianney Lady Lancers Basketball",
  town: "Holmdel, NJ",
  address: "540-A Line Road, Holmdel, NJ 07733",
  gym: "Sr. Bernadette Larson, M.S.C. Center for Athletics & Activities",
  league: "Shore Conference, Class A North",
  leagueShort: "A North",
  firstSeason: "",                           // no source gives the first season
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every championship, the 1,000 point club, records and alumni of St. John Vianney Lady Lancers girls basketball in Holmdel, New Jersey.",

  logo: "/logo.png",                         // the school's athletics V: black with a gold edge, made for a light ground
  logoPaper: "",
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    line: "Holmdel, New Jersey. Eight Tournament of Champions titles, the most of any girls program in the state.",
    photoWide: "/photos/team-smoke.jpg", w: 1500, h: 1000,
    alt: "Thirteen St. John Vianney players in white uniforms stand with arms crossed in the old gym, under the 2022 Tournament of Champions banner",
    caption: "In the old gym, under the 2022 Tournament of Champions banner. Photo: the school's athletics site.",
  },

  // Big faint word across the footer.
  footWord: "LANCERS",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Lancer Stats",

  // Handles as the school's athletics site and the program list them.
  social: [
    { label: "Instagram", handle: "@sjvladylancers", url: "https://www.instagram.com/sjvladylancers/" },
    { label: "X", handle: "@SJVLadyLancers", url: "https://x.com/SJVLadyLancers" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
// How the frame and the big home page blocks are laid out. Take the set you were given: no
// two of the sites share the same one. A block also takes layout="..." in HomePage.jsx.
export const look = {
  bar: "mark",              // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "line",               // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "list",             // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "wide",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu: the V is black with a gold edge, so it stands on the light ground
  heads: "field",           // heading of every inner page: a field of the school's gold
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false,   // the only table found is a week old and has overall records only
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rosters: true,          // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: true,          // who wore it. Needs src/data/jerseys.js with real numbers
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  // home: false removes that block from the home page wherever HomePage.jsx puts it.
  // A block with nothing to show also leaves itself out.
  home: {
    nextGame: true,         // NextTicket
    countdown: true,        // the live clock inside NextTicket
    lastResult: true,       // ResultStrip
    ticker: true,           // Ticker, the slow line of titles
    countUp: true,          // CountUps, numbers that count up once
    banners: true,          // BannerWall
    titlePhoto: true,       // TitlePhoto, one championship picture
    feature: true,          // Feature, a photo beside a big number (homeFeature below)
    upcoming: true,         // Upcoming, the next few games
    seasonNumbers: true,    // SeasonNumbers, this season in numbers
    leaders: true,          // StatLeaders
    roster: true,           // RosterStrip, this year's faces
    chase: true,            // Chase, milestone bars
    coach: true,            // CoachBlock
    onThisDate: true,       // OnThisDate, nearest date from moments.js
    alumni: true,           // AlumniStrip
    press: true,            // PressList
    photoWall: true,        // PhotoWall, four photos from photos.js
    teamRoom: true,         // TeamRoomLinks
  },
  editNote: true,           // "Edit this site" explainer on the Team Room page
};

// ─── Menu ────────────────────────────────────────────────────
// A page that is switched off drops out on its own. Labels may use {mascot},
// {league}, {school} and {stats}. Keep it to about twenty links: the deep pages hang off
// another one. History leads to playoffs, 1,000 points, honors, past rosters, head to head and
// who wore it, News to the press, Support to the sponsors, Team Room to the alerts, Roster to
// the players. A page that matters more here may move up into the menu.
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
    { id: "thousand", label: "1,000 Point Club" },
    { id: "records", label: "Record Book" },
    { id: "playoffs", label: "Playoff Games" },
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
// ticker: leave [] and the site builds it from titles.js and seasons.js. A win total goes
// in only when no season is missing from it.
export const ticker = [
  "8 TOURNAMENT OF CHAMPIONS TITLES", "1991", "1993", "1995", "1997", "1999", "2009", "2016", "2022",
  "SIX STATE TITLES IN A ROW, 1990 TO 1995", "22 PLAYERS WITH 1,000 POINTS", "32-1 IN 2021-22", "HOLMDEL, NEW JERSEY",
];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 8, suffix: "", label: "Tournament of Champions titles" },
  { n: 22, suffix: "", label: "1,000 point scorers" },
  { n: 12, suffix: "", label: "Alumni playing in college now" },
  { n: 6, suffix: "", label: "State titles in a row, 1990 to 1995" },
];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Class of 2026",
  big: "3",
  title: "Three 1,000 point scorers in one senior class",
  text: "Madison Kocis finished with 1,293 points and signed with Penn. Stella Lockhart scored 1,064 and went to Georgetown. Taylor Sofilkanich scored 1,046 and went to Duke. All three names went on the school's banner in 2026.",
  photo: "/photos/signing-2025.jpg", w: 1500, h: 1000,
  pos: "50% 30%",
  alt: "Seven St. John Vianney athletes at the signing table in the old gym, three of them basketball players in Penn, Duke and Georgetown sweatshirts",
  caption: "Signing day, November 2025. Standing: Madison Kocis (Penn), Taylor Sofilkanich (Duke) and Stella Lockhart (Georgetown), with four Lancers from other sports",
  buttons: [{ label: "1,000 point club", href: "/thousand" }, { label: "Next level", href: "/nextlevel" }],
};

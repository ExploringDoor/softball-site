// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//

export const site = {
  slug: "don-bosco-prep",
  host: "don-bosco-hoops.vercel.app",
  school: "Don Bosco Prep",
  schoolShort: "Don Bosco Prep",
  mascot: "Ironmen",
  mascotOne: "Ironman",
  sport: "Boys Basketball",
  name: "Don Bosco Prep Ironmen",
  siteName: "Don Bosco Prep Ironmen Basketball",
  town: "Ramsey, NJ",
  address: "492 N. Franklin Turnpike, Ramsey, NJ 07446",
  gym: "",                                  // no page names the gym, so none is named here
  league: "Big North Conference, United Division",
  leagueShort: "Big North United",
  firstSeason: "",                          // not found. The oldest fact on record is the 1944 state title
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, seven state championships, every season on record and the alumni of Don Bosco Prep Ironmen boys basketball in Ramsey, New Jersey.",

  logo: "/logo.png",                        // the athletic DB mark, transparent, as the school's athletics site serves it
  logoPaper: "",
  logoShape: "",
  mark: "/mark.png",
  badge: "/badge.webp",                      // the round DB BASKETBALL mark from the school's basketball page: the first screen
  footLogo: "/badge.webp",                   // the footer stands on dark maroon, where the maroon DB mark reads as an outline: the round mark reads there

  // Read by src/home/Hero.jsx. The line of state title years is built from titles.js there.
  // photo "": the first screen is the maroon field with the badge and the name, nothing else.
  // The one team picture in the school's library (BASKETBALL-TEAM.jpg) is held back: it cannot be
  // trimmed without cutting a teammate, and a small child stands in it. See research/REPORT.md.
  hero: {
    place: "Ramsey, New Jersey",
    photo: "", w: 0, h: 0,
    alt: "",
    caption: "",
  },

  footWord: "IRONMEN",
  statsName: "Ironmen Stats",

  // As linked from the school's athletics site. None is a basketball account: the athletics
  // department and the school run them.
  social: [
    { label: "X", handle: "@IronmenAthletic", url: "https://x.com/IronmenAthletic", by: "school" },
    { label: "Instagram", handle: "@db_ironmenathletics", url: "https://www.instagram.com/db_ironmenathletics/", by: "school" },
    { label: "YouTube", handle: "@DonBoscoPrepOfficial", url: "https://www.youtube.com/@DonBoscoPrepOfficial", by: "school" },
  ],
  followLine: "Don Bosco Prep athletics and the school run these accounts. The athletics site links the YouTube channel as its live stream.",

  sources: ["the NJSIAA record book", "MaxPreps", "NorthJerseySports.com", "Central Jersey Sports Radio", "NBA.com", "Yardbarker", "SI.com", "Wikipedia", "the athletics sites of the colleges its alumni play for"],
  photoSources: ["the school's athletics site", "official college athletics sites", "Wikimedia Commons"],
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
  bar: "paper",             // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "row",                // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",           // heading of every inner page
  foot: "band",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, press: true, photos: true,
    standings: false,       // MaxPreps shows three of the five United teams and no league game has been played: no table to print
    history: true, championships: true, seasons: true, records: true,
    nextlevel: true, alumni: true,
    thousand: false,        // two names a source supports, no totals and no list: they stand in the record book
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
    { id: "lastseason", label: "Last Season" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "press", label: "In the Press" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "Championships" },
    { id: "history", label: "Program History" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "rivalry", label: "Head to Head" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "jerseys", label: "Retired Numbers" },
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
// Written here: the site never types a count it cannot stand behind. Seven is the number the
// NJSIAA record book prints for Don Bosco Prep, and it matches the seven rows in titles.js.
export const ticker = [
  "7 STATE CHAMPIONSHIPS",
  "1944", "1966", "1968", "1970", "2017", "2018", "2024",
  "NO. 24 AND NO. 2 RETIRED, DECEMBER 2026",
  "IRONMEN",
];

// No count up: no source prints a program win total or a settled coach's total.
export const countUp = [];

// No milestone bar: nothing with a printed total is in reach.
export const chase = [];

// The Feature block is not used.
export const homeFeature = null;

// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//

export const site = {
  slug: "salesianum",
  host: "salesianum-hoops.vercel.app",
  school: "Salesianum School",
  schoolShort: "Salesianum",
  mascot: "Sals",
  mascotOne: "",                            // no singular is in use: the pages then say "player"
  sport: "Boys Basketball",
  name: "Salesianum",
  siteName: "Salesianum Sals Basketball",
  town: "Wilmington, DE",
  address: "1801 N. Broom Street, Wilmington, DE 19802",
  gym: "Birkenheuer Gymnasium",
  league: "Catholic Conference",
  leagueShort: "Catholic Conf.",
  firstSeason: "1912-13",                   // the school's own basketball page: the junior class, under Fr. Francis Mahoney
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every season on record, three state championships, ten state finals, records and alumni of Salesianum School boys basketball in Wilmington, Delaware.",

  logo: "/logo.png",                        // the school mark in white, for the navy grounds (same file, ink changed)
  logoPaper: "/logo-paper.png",             // the school mark as the school store publishes it, navy on clear
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    logo: "/logo-lockup.png",                // the whole school mark as the school store publishes it: the S over the name
    line: "State champions 2014, 2015 and 2023",
    photo: "/photos/2014-state-champions.jpg", w: 1440, h: 758,
    alt: "The 2014 Salesianum team with the state championship trophy on the floor of the Bob Carpenter Center",
    caption: "The 2014 state champions at the Bob Carpenter Center, March 8, 2014",
  },

  footWord: "SALS",
  statsName: "Sals Stats",

  followKicker: "Watch and follow",
  followLine: "Where to watch the Sals, buy a ticket and find the school store. The program's Instagram and X accounts go here once the handles are confirmed.",
  // The Follow page. Only addresses that were opened and checked. The program's Instagram and X
  // handles in the lead record were not opened, so they are left out until someone confirms them.
  social: [
    { label: "WSAL on YouTube", handle: "The student broadcast streams home games", url: "https://www.youtube.com/channel/UCZmc7wDMh4D00-8V3GkaEMQ" },
    { label: "NFHS Network", handle: "Salesianum School basketball", url: "https://www.nfhsnetwork.com/schools/salesianum-school-wilmington-de/basketball" },
    { label: "Tickets", handle: "The school's Fan Zone page links its box office", url: "https://www.salesianum.org/take-hold/involvement-and-activities/fan-zone" },
    { label: "School store", handle: "salesianumstore.com", url: "https://salesianumstore.com/" },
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
  bar: "paper",             // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "line",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "list",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "record",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",            // heading of every inner page
  foot: "band",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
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
    { id: "lastseason", label: "Last Season" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
    { id: "press", label: "In the Press" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
    { id: "jerseys", label: "Retired No. 5" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "thousand", label: "1,000 Point Club" },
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
export const ticker = ["STATE CHAMPIONS 2014", "STATE CHAMPIONS 2015", "STATE CHAMPIONS 2023", "10 STATE FINALS", "PLAYING SINCE 1912", "SALS"];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 3, label: "State championships" },
  { n: 10, label: "State finals" },
  { n: 115, label: "Seasons since 1912" },
  { n: 8, label: "Sals on college rosters, 2026-27" },
];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Retired twice",
  big: "5",
  title: "One number, two stories",
  text: "No. 5 went up for Donte DiVincenzo on April 27, 2022, the first retired number in school history. From 2026-27 it is retired in every sport for the five students who integrated Salesianum on November 14, 1950.",
  photo: "/photos/school-entrance-2007.jpg", w: 1200, h: 900,
  pos: "50% 50%",
  alt: "The front entrance of Salesianum School at 18th and Broom",
  caption: "Salesianum School, 18th and Broom. Photo: Grenavitar, public domain, Wikimedia Commons",
  buttons: [{ label: "The story of No. 5", href: "/jerseys" }, { label: "Program history", href: "/history" }],
};

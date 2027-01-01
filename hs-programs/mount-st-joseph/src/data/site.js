// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Mount Saint Joseph High School, Baltimore. Facts from research/data.json and research/REPORT.md.

export const site = {
  slug: "mount-st-joseph",
  host: "mount-st-joseph-hoops.vercel.app",
  school: "Mount Saint Joseph High School",
  schoolShort: "Mount Saint Joseph",
  mascot: "Gaels",
  mascotOne: "Gael",
  sport: "Boys Basketball",
  name: "Mount Saint Joseph Gaels",
  siteName: "Mount Saint Joseph Gaels Basketball",
  town: "Baltimore, MD",
  address: "4403 Frederick Avenue, Baltimore, MD 21229",
  gym: "The Smith Center",
  league: "Baltimore Catholic League",
  leagueShort: "BCL",
  firstSeason: "",                          // the school hired a basketball coach in 1910, but no source names a first season
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every Baltimore Catholic League game since 1971, championships, records and alumni of Mount Saint Joseph Gaels boys basketball in Baltimore.",

  // No logo file may be used (the school's picture hosts refuse automated reading). The name is set in the
  // display type wherever a logo would stand, and small slots show the same initials tile an opponent gets.
  logo: "",
  logoPaper: "",
  logoShape: "",
  mark: "/mark.svg",                        // the browser tab: the initials in type on the school purple

  // Read by src/home/Hero.jsx. The record, the last result and the next game are worked out from schedule.js.
  hero: {
    place: "Baltimore, Maryland",       // the title counts under the name are counted from titles.js
  },

  footWord: "GAELS",
  statsName: "Gael Stats",

  // The school's athletics accounts, linked from msjnet.edu. The basketball accounts on the lead sheet were not opened.
  social: [
    { label: "Instagram", handle: "@msjgaels", url: "https://www.instagram.com/msjgaels/" },
    { label: "X", handle: "@MSJGaels", url: "https://x.com/MSJGaels" },
    { label: "YouTube", handle: "MSJ TV", url: "https://www.youtube.com/@MSJ_TV" },
    { label: "Tickets", handle: "GoFan", url: "https://gofan.co/app/school/MD9615" },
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
  next: "row",                // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "levels",           // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "list",             // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "record",          // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",           // heading of every inner page
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: true, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        /* no complete 1,000 point list has been published */ nextlevel: true, alumni: true,
    rosters: true,          // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    games: true,            // every league game since 1971-72 (src/data/seasons.js, seasonDetail)
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: false,         // no source prints past numbers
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
    titlePhoto: false,      // no picture of a title team may be used
    feature: false,         // no team photo to put beside it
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
    { id: "standings", label: "Standings" },
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "games", label: "Every {league} Game" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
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
export const ticker = [];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. No team photo may be used, so there is none.
export const homeFeature = null;

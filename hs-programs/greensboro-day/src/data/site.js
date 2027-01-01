// SITE IDENTITY, MENU AND SWITCHES
// Greensboro Day School boys basketball, Greensboro, North Carolina. Facts from research/data.json and research/REPORT.md.
// Plain JavaScript on purpose: vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "greensboro-day",
  host: "greensboro-day-hoops.vercel.app",
  school: "Greensboro Day School",
  schoolShort: "Greensboro Day",
  mascot: "Bengals",
  mascotOne: "Bengal",
  initials: "GDS",                          // how the school shortens its own name: the tile in a game row and on the sample store
  sport: "Boys Basketball",
  name: "Greensboro Day Bengals",
  siteName: "Greensboro Day Bengals Basketball",
  town: "Greensboro, NC",
  address: "5401 Lawndale Drive, Greensboro, NC 27455",
  gym: "Dillard Gym",
  league: "Piedmont Triad Athletic Conference",
  leagueShort: "PTAC",
  firstSeason: "1971-72",                   // the school's release of February 1, 2021 gives 1971-72 as the first varsity team
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, 14 state championships, every season under Freddy Johnson, the holiday invitational, records and alumni of Greensboro Day Bengals boys basketball.",

  // No logo file may be used: the school's own pictures are off limits for this sample, and that includes the
  // Bengal shield. The name is set in the display type wherever a logo would stand, and nothing is drawn in its place.
  logo: "",
  logoPaper: "",
  logoShape: "",
  mark: "/mark.svg",                        // the browser tab: the initials in type on the school green

  // Read by src/home/Hero.jsx. The record, the last result and the next game come from schedule.js.
  hero: {
    place: "Greensboro, North Carolina",
    line: "Head coach Freddy Johnson is in his 50th season.",
  },

  footWord: "BENGALS",
  statsName: "Bengal Stats",

  // The school's own accounts and links, from the footer and the team page of the school site. The program's own
  // account named on the lead sheet was not opened, so it is not listed.
  social: [
    { label: "Instagram", handle: "@greensboroday", url: "https://www.instagram.com/greensboroday/", by: "school" },
    { label: "Facebook", handle: "Greensboro Day School", url: "https://www.facebook.com/GreensboroDay", by: "school" },
    { label: "YouTube", handle: "Greensboro Day School", url: "https://www.youtube.com/user/GreensboroDaySchool", by: "school" },
    { label: "Live stream", handle: "NFHS Network", url: "https://www.nfhsnetwork.com/schools/greensboro-day-school-greensboro-nc", by: "school" },
    { label: "Tickets", handle: "Hudl", url: "https://fan.hudl.com/usa/nc/greensboro/organization/152497/gds-high-school/tickets", by: "school" },
  ],

  sources: ["MaxPreps (this season's schedule and roster)", "GreensboroSports.com", "the holiday invitational's own results page", "Internet Archive copies of the school's own pages", "the colleges' own roster and statistics pages"],
  photoSources: [],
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
  coach: "record",          // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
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
    lastseason: true,
    standings: false,       // MaxPreps served only three rows of the conference table: part of a table stays out
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // no 1,000 point list has been found
    nextlevel: true, alumni: true,
    invitational: true,     // the holiday invitational: every final, score and MVP
    rosters: true,          // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: false,         // only this season's numbers are known. The three retired jerseys are on History and the Record Book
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
    titlePhoto: false,      // TitlePhoto, one championship picture
    feature: false,         // Feature, a photo beside a big number (homeFeature below)
    upcoming: true,         // Upcoming, the next few games
    seasonNumbers: true,    // SeasonNumbers, this season in numbers
    leaders: false,         // StatLeaders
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
    { id: "press", label: "In the Press" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "invitational", label: "The Invitational" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Playoff Games" },
    { id: "records", label: "Record Book" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "honors", label: "Honors" },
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

// One photo beside one big number: there is no team photo that may be used, so there is none.
export const homeFeature = null;

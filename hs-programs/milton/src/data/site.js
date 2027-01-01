// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Every value below is a PLACEHOLDER for a made up program. Replace all of it.

export const site = {
  slug: "milton",                           // folder name and file name stem (calendar file, storage keys)
  host: "milton-eagles-hoops.vercel.app",   // where the site will live. No https:// and no slash. Fills the link preview
  school: "Milton High School",
  schoolShort: "Milton",                    // how the program is said out loud
  mascot: "Eagles",                         // plural
  mascotOne: "Eagle",                       // singular, used in a few headings
  sport: "Boys Basketball",
  name: "Milton Eagles",                    // team name in sentences
  siteName: "Milton Eagles Basketball",     // browser title and footer
  town: "Milton, Georgia",
  address: "13025 Birmingham Hwy, Alpharetta, GA 30004",   // the school's mailing address, per the school athletics site
  gym: "",                                  // the gym's name was not found in any source that could be read
  league: "GHSA Region 7-AAAAAA",           // Class 6A, Region 7 in 2026-27, per MaxPreps and the AJC
  leagueShort: "Region",
  firstSeason: "",                          // not found. The earliest season on record is 1957-58
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, three state championships, every season on record, playoff games and alumni of Milton Eagles boys basketball.",

  logo: "/logo.png",                        // the athletic department's own mark: a red block M with a white and navy edge. 359 x 313, transparent
  logoPaper: "",                            // the same file reads on a light ground
  logoShape: "",
  mark: "/mark.png",                        // square icon for the browser tab, made from the same file

  // Read by src/home/Hero.jsx.
  hero: {
    line: "Three state championships: 2010, 2012 and 2021.",
    kicker: "Milton High School, Milton, Georgia",
  },

  // Big faint word across the footer.
  footWord: "EAGLES",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Eagle Stats",

  // Only links read on the school athletics site (miltonathletics.com). The program's own accounts
  // are on a site that could not be read, so they are not listed.
  followLine: "The school athletics department's accounts, its ticket page and its video stream. The program's own accounts will be added once the coaching staff confirms them.",
  social: [
    { label: "X", handle: "@MiltonHSEagles", url: "https://x.com/MiltonHSEagles", by: "school" },
    { label: "Facebook", handle: "Milton Athletics", url: "https://www.facebook.com/Milton-Athletics-751089054934006/", by: "school" },
    { label: "Tickets", handle: "GoFan", url: "https://gofan.co/app/school/GA5159", by: "school" },
    { label: "Video", handle: "NFHS Network", url: "https://www.nfhsnetwork.com/schools/1c134bb437", by: "school" },
  ],

  // The Policies page names only what is true here.
  sources: ["the Georgia High School Association", "the Georgia High School Basketball Project", "MaxPreps", "the Atlanta Journal-Constitution", "GPB", "Appen Media", "Sandy's Spiel"],
  photoSources: ["the school athletics site (the M logo)", "Wikimedia Commons under free licenses"],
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
  next: "row",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "levels",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "deep",            // top bar and menu
  heads: "band",            // heading of every inner page
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, press: true,
    photos: false,          // off: no picture of a Milton team could be used. The three pros show larger on Next Level, the school on History, the credits on Policies
    standings: false,       // only three rows of the region table are published, and part of a table stays out
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // no 1,000 point list is published: the few names a source gives are in the record book
    nextlevel: true, alumni: true,
    rosters: false,         // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: false,         // who wore it. Needs src/data/jerseys.js with real numbers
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
    { id: "press", label: "In the Press" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "Championships" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "seasons", label: "Every Season" },
    { id: "history", label: "Program History" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
    { id: "rivalry", label: "Head to Head" },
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
export const ticker = ["STATE CHAMPIONS 2010", "STATE CHAMPIONS 2012", "STATE CHAMPIONS 2021", "5 STATE FINALS", "9 STATE SEMIFINALS", "BEACH BALL CLASSIC CHAMPIONS 2011 AND 2020", "REGION 7-AAAAAA", "MILTON EAGLES"];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
// No team photograph could be used, so there is no photo feature.
export const homeFeature = null;

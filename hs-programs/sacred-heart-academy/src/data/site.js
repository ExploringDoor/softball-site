// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Sacred Heart Academy girls basketball, Louisville, Kentucky. Facts from research/data.json and REPORT.md.

export const site = {
  slug: "sacred-heart-academy",
  host: "sacred-heart-valkyries-hoops.vercel.app",
  school: "Sacred Heart Academy",
  schoolShort: "Sacred Heart",
  mascot: "Valkyries",
  mascotOne: "Valkyrie",
  sport: "Girls Basketball",
  name: "Sacred Heart Valkyries",
  siteName: "Sacred Heart Valkyries Basketball",
  town: "Louisville, Kentucky",
  address: "3175 Lexington Road, Louisville, KY 40206",
  gym: "",                                  // the school lists a gym, no page gives it a name
  league: "KHSAA 7th Region, District 27",
  leagueShort: "District 27",
  firstSeason: "",                          // not found. The KHSAA girls tournament returned in 1975
  season: "2026-27",
  timeZone: "America/New_York",             // Louisville is on Eastern time
  description: "Schedule, roster, nine state championships, every Sweet 16 box score since 2020, records and alumni of Sacred Heart Academy Valkyries girls basketball in Louisville, Kentucky.",

  // No athletic logo file could be used: the school site has only a small wordmark (360 x 90, navy
  // letters), so nothing is drawn in its place. The name stands in the display type, and the wordmark
  // shows only in the light top bar, at a size where it is sharp.
  logo: "",
  logoPaper: "",
  logoShape: "",
  wordmark: "/logos/wordmark.png",          // 262 x 90, cut from the school's header image without the second badge beside it
  mark: "/mark.svg",                        // the browser tab: two letters in type on the school navy

  // Read by src/home/Hero.jsx. photoWide "" gives the solid navy first screen, which is what this site
  // uses: the two 2022 title pictures on the school's post carry no credit and no sign that the school
  // took them (web sized files saved from a phone, press style courtside work, and the post links to a
  // newspaper story), so they are not used anywhere.
  hero: {
    place: "Louisville, Kentucky",
    photoWide: "",
    alt: "",
    caption: "",
  },

  footWord: "VALKYRIES",
  statsName: "Valkyrie Stats",

  // Only the school's accounts are linked from the school site. No page opened prints an account
  // of the basketball program's own.
  social: [
    { label: "Instagram", handle: "@shalouisville", url: "https://www.instagram.com/shalouisville/", by: "school" },
    { label: "X", handle: "@shalouisville", url: "https://x.com/shalouisville", by: "school" },
    { label: "Facebook", handle: "shalouisville", url: "https://www.facebook.com/shalouisville", by: "school" },
    { label: "Tickets", handle: "GoFan, online only", url: "https://gofan.co/app/school/KY6213", by: "school" },
    { label: "Sacred Heart Academy athletics", handle: "sha.shslou.org", url: "https://sha.shslou.org/apps/pages/athletics", by: "school" },
  ],
  followLine: "The school's own accounts, its ticket page and its athletics page. No account of the basketball program's own has been confirmed.",

  sources: ["the KHSAA record book and its official box scores", "the school's own news posts", "MaxPreps", "published coverage"],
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
  next: "line",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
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
    { id: "honors", label: "Honors" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "rosters", label: "Past Rosters" },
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
export const ticker = ["9 STATE CHAMPIONSHIPS", "1976", "2002", "2003", "2004", "2021", "2022", "2023", "2024", "2025", "13 7TH REGION TITLES", "GO HEART"];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number: not used on this site (the coach section and the title wall carry it).
export const homeFeature = null;

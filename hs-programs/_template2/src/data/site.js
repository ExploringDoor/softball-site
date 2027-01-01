// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Every value below is a PLACEHOLDER for a made up program. Replace all of it.

export const site = {
  slug: "template-high",                    // folder name and file name stem (calendar file, storage keys)
  host: "example-hoops.vercel.app",         // where the site will live. No https:// and no slash. Fills the link preview
  school: "Template High School",
  schoolShort: "Template High",             // how the program is said out loud
  mascot: "Zephyrs",                        // plural
  mascotOne: "Zephyr",                      // singular, used in a few headings
  sport: "Boys Basketball",                 // "Boys Basketball" or "Girls Basketball"
  name: "Template High Zephyrs",            // team name in sentences
  siteName: "Template High Zephyrs Basketball", // browser title and footer
  town: "Sampleville, ST",
  address: "100 Example Avenue, Sampleville, ST 00000",
  gym: "Example Fieldhouse",
  league: "Sample Valley Conference",
  leagueShort: "SVC",
  firstSeason: "1961-62",                   // ONLY when a source says so, else "". Never the oldest row in seasons.js
  season: "2026-27",                        // the season the schedule and roster belong to
  timeZone: "America/New_York",             // IANA zone the school plays in
  description: "Schedule, roster, every season, championships, records and alumni of Template High Zephyrs boys basketball.",

  logo: "/logo.svg",                        // transparent, made for dark backgrounds, shown BIG
  logoPaper: "",                            // the same logo made for a light ground. Leave "" when the first one reads on both
  logoShape: "",                            // "wide" when it is at least twice as wide as it is high (a wordmark), else ""
  mark: "/mark.svg",                        // square icon for the browser tab

  // Read by src/home/Hero.jsx, which is yours to write. Add or drop keys as your hero needs.
  hero: {
    line: "2026 conference and district champions",
    photoWide: "/photos/placeholder-wide.svg",
    photoTall: "/photos/placeholder-tall.svg",
    posWide: "50% 20%",
    posTall: "50% 20%",
    alt: "The varsity team in a huddle before a home game",
  },

  // Big faint word across the footer.
  footWord: "ZEPHYRS",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Zephyr Stats",

  // Social accounts for the Follow page. Leave the list empty to show an honest empty state.
  // by: "program" (the team's own account) or "school" (the school's or the athletic
  // department's). Open each one before you say whose it is: the page repeats it. Without by
  // the page does not say. followLine: your own line under the title (optional).
  social: [
    { label: "Instagram", handle: "@templatezephyrs", url: "https://example.com/instagram", by: "program" },
    { label: "X", handle: "@templatezephyrs", url: "https://example.com/x", by: "program" },
    { label: "YouTube", handle: "Template Zephyrs TV", url: "https://example.com/youtube", by: "school" },
  ],

  // The Policies page names only what is true here.
  //   sources       who the facts come from, as the page should say it. [] and it says "the school,
  //                 the league and published coverage" (no league for an independent)
  //   photoSources  where the pictures come from. [] and the page names only what the data
  //                 proves: the school credit line in photos.js, college headshots, Commons
  sources: ["the school", "the conference", "the state association", "local coverage"],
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
  next: "board",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "wide",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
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
    lastseason: true, standings: true, press: true, photos: true,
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

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Last season",
  big: "24-5",
  title: "A banner year, start to finish",
  text: "Placeholder paragraph. Two or three sentences about last season, in the program's own words and from a source in research/REPORT.md.",
  photo: "/photos/placeholder-team.svg", w: 1800, h: 900,
  pos: "50% 20%",
  alt: "The team in two rows after the final",
  caption: "February 2026",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "Every season", href: "/seasons" }],
};

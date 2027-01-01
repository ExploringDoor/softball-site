// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Sierra Canyon School GIRLS basketball. Facts and sources: research/REPORT.md.

export const site = {
  slug: "sierra-canyon-girls",              // folder name and file name stem (calendar file, storage keys)
  host: "sierra-canyon-girls-hoops.vercel.app", // where the site will live. No https:// and no slash. Fills the link preview
  school: "Sierra Canyon School",
  schoolShort: "Sierra Canyon",             // how the program is said out loud
  mascot: "Trailblazers",                   // plural
  mascotOne: "Trailblazer",                 // singular, used in a few headings
  sport: "Girls Basketball",
  name: "Sierra Canyon Trailblazers",       // team name in sentences
  siteName: "Sierra Canyon Trailblazers Girls Basketball", // browser title and footer
  town: "Chatsworth, CA",
  address: "20801 Rinaldi Street, Chatsworth, CA 91311",
  gym: "",                                  // no page names the gym
  league: "Mission League",
  leagueShort: "Mission League",
  firstSeason: "",                          // no source says when the program started. 2006-07 is only the oldest season MaxPreps has
  season: "2026-27",                        // the season the schedule and roster belong to
  timeZone: "America/Los_Angeles",          // IANA zone the school plays in
  description: "Schedule, roster, every season, championships, records and alumnae of Sierra Canyon Trailblazers girls basketball in Chatsworth, California.",

  logo: "/logo.png",                        // the school crest in white, for the navy and dark grounds
  logoPaper: "/logo-navy.png",              // the same crest in the school's navy, for the cream ground
  logoShape: "",
  mark: "/mark.png",                        // square icon for the browser tab

  // Read by src/home/Hero.jsx.
  hero: {
    kicker: "Girls Basketball",
    line: "Five CIF State championships: 2013, 2014, 2015, 2019 and 2022.",
    photo: "/photos/team-2026-27.jpg", w: 1600, h: 914,
    alt: "The 2026-27 Sierra Canyon girls basketball team in two rows in the school gym, under the wall that lists the league championships",
    caption: "The 2026-27 Trailblazers. Photo: Sierra Canyon School",
  },

  // Read by src/home/Signature.jsx: the words over the three steps. The steps themselves are counted from titles.js.
  climb: {
    kicker: "Five state titles under one coach",
    title: "Division V, Division IV, then the Open Division",
    text: "Alicia Komaki's first varsity team, in 2012-13, had six players. It won the CIF State Division V title. The next two teams won Division IV. Then came the Open Division, where the 2019 and 2022 teams won the state title.",
    steps: [
      { cls: "Division V", label: "Division V" },
      { cls: "Division IV", label: "Division IV" },
      { cls: "Open Division", label: "Open Division" },
    ],
  },

  // Big faint word across the footer: what the home jerseys say.
  footWord: "BLAZERS",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Trailblazer Stats",

  // Social accounts for the Follow page. by: "program" or "school".
  social: [
    { label: "Instagram", handle: "@sierracanyonathletics", url: "https://www.instagram.com/sierracanyonathletics/", by: "school" },
    { label: "Hudl", handle: "Sierra Canyon girls varsity on Hudl", url: "https://fan.hudl.com/usa/ca/chatsworth/organization/749/sierra-canyon-high-school/team/212587/girls-varsity-basketball", by: "school" },
  ],
  followLine: "The athletic department's Instagram account and the school's Hudl page, the two places the school's girls basketball page links to.",

  // The Policies page names only what is true here.
  sources: ["Sierra Canyon School's own pages", "the CIF Southern Section", "the team's Hudl page", "MaxPreps", "Cal-Hi Sports", "ESPN", "High School on SI", "the newspapers named beside a number", "college and league pages for the alumnae"],
  photoSources: ["Sierra Canyon School's own site and its Flickr account", "the archived copy of the school's former athletics site", "Wikimedia Commons"],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
// How the frame and the big home page blocks are laid out.
export const look = {
  bar: "paper",             // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "line",             // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",       // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "faces",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// A light site: the page is the school's cream, the headings of the inner pages and the footer are navy.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",           // heading of every inner page
  foot: "field",            // footer
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true,
    standings: false,       // MaxPreps shows three rows of the Mission League table: part of a table stays out
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // no 1,000 point list is published
    nextlevel: true, alumni: true,
    rosters: true,
    playoffs: true,
    honors: true,
    rivalry: true,
    jerseys: true,
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    nextGame: true,
    countdown: true,
    lastResult: true,
    ticker: true,
    countUp: true,
    banners: true,
    titlePhoto: true,
    feature: true,
    upcoming: true,
    seasonNumbers: true,
    leaders: true,
    roster: true,
    chase: true,
    coach: true,
    onThisDate: true,
    alumni: true,
    press: true,
    photoWall: true,
    teamRoom: true,
  },
  editNote: true,           // "Edit this site" explainer on the Team Room page
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "2025-26 Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "press", label: "In the Press" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
    { id: "rivalry", label: "Head to Head" },
  ]},
  { label: "Alumnae", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "Alumnae" },
    { id: "rosters", label: "Past Rosters" },
    { id: "jerseys", label: "Who Wore It" },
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
// Every item is a count of rows in titles.js or a dated fact with a source in research/REPORT.md.
export const ticker = [
  "CIF STATE CHAMPIONS 2013, 2014, 2015, 2019, 2022",
  "5 SOUTHERN CALIFORNIA REGIONAL TITLES",
  "CIF SOUTHERN SECTION CHAMPIONS 2009, 2013, 2023, 2026",
  "11 LEAGUE TITLES",
  "NO. 1 IN ESPN'S FINAL 2023 RANKING AT 31-1",
  "2026 'IOLANI CLASSIC CHAMPIONS",
];

// Not used on the home page: the titles stand on the banner wall and in the ticker.
export const countUp = [];

// No milestone bar: no source prints the head coach's current win total, and no 1,000 point list exists.
export const chase = [];

// Not used: the home page shows last season's title photo whole instead.
export const homeFeature = null;

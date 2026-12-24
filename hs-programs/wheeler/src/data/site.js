// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
// Sources for every fact: research/REPORT.md.

export const site = {
  slug: "wheeler",
  school: "Wheeler High School",
  schoolShort: "Wheeler",
  mascot: "Wildcats",
  mascotOne: "Wildcat",
  sport: "Boys Basketball",
  name: "Wheeler Wildcats",
  siteName: "Wheeler Wildcats Basketball",
  town: "Marietta, GA",
  address: "375 Holt Rd NE, Marietta, GA 30068",
  gym: "Douglas L. Lipscomb Gymnasium",
  league: "GHSA Class 7A, Region 5",          // 2026-27, per the GHSA region alignment page. The 2025 and 2026 titles were won in Class 6A
  leagueShort: "Region",
  division: "",
  classification: "GHSA Class 7A",
  firstSeason: "",                          // the school opened in 1965; no source gives the first season
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Sample program site for Wheeler Wildcats boys basketball in Marietta, Georgia: schedule, roster, 11 state championships, every season on record, the record book and alumni.",

  logo: "/logo.png",                        // the program's own Wheeler Basketball roundel, 320px
  logoRatio: 1,
  mark: "/logo.png",

  hero: {
    layout: "split",
    line1: "Wheeler",
    line2: "Wildcats",
    tags: ["Boys Basketball", "11 State Championships", "2026 GHSA Class 6A Champions"],
    photoWide: "/photos/bench-celebration.jpg",
    photoTall: "",
    posWide: "50% 30%",
    posTall: "50% 30%",
    alt: "Wheeler players on the bench celebrate during a home game",
  },

  footWord: "WILDCATS",
  statsName: "Wildcats Stats",

  // Only accounts a source confirms. The program account is the one the photos
  // folder was pulled from; the other two are linked from the athletic association site.
  social: [
    { label: "Instagram", handle: "@wheelerhoopsga (boys basketball)", url: "https://www.instagram.com/wheelerhoopsga/" },
    { label: "Instagram", handle: "@wheelerathleticassociation (all Wheeler sports)", url: "https://www.instagram.com/wheelerathleticassociation/" },
    { label: "X", handle: "@WheelerAthAssn (all Wheeler sports)", url: "https://x.com/WheelerAthAssn" },
    { label: "Tickets", handle: "GoFan, Wheeler High School", url: "https://gofan.co/app/school/GA5387" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: true, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // only two members are confirmed, so they sit in the record book instead
    nextlevel: true, alumni: true,
    rivalry: true,          // counted from the game lists since 2005-06, and says so
    jerseys: true,          // numbers from the MaxPreps rosters, 2006-07 on
    camps: true,            // labelled sample: the program posts no camp
    store: true,            // labelled sample
    sponsors: true,         // real: the athletic association's published sponsorship levels
    support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true,
    lastResult: true,
    ticker: true,
    countUp: true,
    chase: true,
    banners: true,
    feature: true,
    upcoming: true,
    onThisDate: true,
    alumni: true,
    press: true,
    photoWall: false,       // three photos on file, all 640 pixels wide: they are on the Photos page instead
    teamRoom: true,
  },
  editNote: true,
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "standings", label: "Region Standings" },
    { id: "lastseason", label: "2025-26 Recap" },
    { id: "press", label: "In the Press" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "coach", label: "Head Coach" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "11 State Titles" },
    { id: "history", label: "Program History" },
    { id: "seasons", label: "Every Season" },
    { id: "records", label: "Record Book" },
    { id: "alumni", label: "All Time Greats" },
    { id: "nextlevel", label: "Next Level" },
    { id: "jerseys", label: "Who Wore It" },
    { id: "rivalry", label: "Head to Head" },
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
    { id: "sponsors", label: "Sponsors" },
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// Every line is a count from research/REPORT.md. No disputed record is used.
export const ticker = [
  "11 GHSA STATE CHAMPIONSHIPS",
  "1994",
  "2002",
  "2003",
  "2005",
  "2009",
  "2015",
  "2020",
  "2021",
  "2023",
  "2025",
  "2026",
  "BACK TO BACK STATE CHAMPIONS",
  "18 FINAL FOURS",
  "5 MR. GEORGIA BASKETBALL AWARDS",
  "6 NBA PLAYERS",
];

export const countUp = [
  { n: 11, label: "State championships" },
  { n: 18, label: "State Final Fours" },
  { n: 37, label: "State tournament teams" },
  { n: 5, label: "Mr. Georgia Basketball awards" },
  { n: 6, label: "NBA players" },
];

// chase: left empty on purpose. src/lib/derive.js builds the bars for this site
// from the schedule and titles (coach wins at Wheeler, state titles, the coach's titles).
export const chase = [];

// A title team photo under the home banner wall. Shown whole. null to drop it.
export const bannerPhoto = {
  src: "/photos/title-2025-macon.jpg", w: 986, h: 555,
  alt: "The 2025 Wheeler team with the trophy under the GHSA Champions sign at the Macon Coliseum",
  title: "Banner No. 10, March 8, 2025",
  caption: "Wheeler 61, Newton 56 at the Macon Coliseum. The tenth title made Wheeler the sixth Georgia school with ten. See every title, the road to each one and the team photos.",
};

export const homeFeature = {
  kicker: "Defending state champions",
  big: "11",
  title: "Eleven banners, five of them in the last seven seasons",
  text: "Wheeler beat Pebblebrook 62-52 at the Macon Coliseum on March 14, 2026 for its 11th GHSA state championship and its second in a row. Colben Landrew scored 29 points with 12 rebounds and was named the game's MVP. The Wildcats finished 27-6 and did not lose on the court to a Georgia team.",
  photo: "/photos/state-champions-macon.jpg",
  pos: "50% 30%",
  alt: "The 2026 Wheeler team, coaches and staff pose with the trophy and the GHSA Champions sign on the floor of the Macon Coliseum",
  caption: "2026 champions in Macon",
  whole: true,
  buttons: [{ label: "All 11 titles", href: "/championships" }, { label: "2025-26, game by game", href: "/lastseason" }],
};

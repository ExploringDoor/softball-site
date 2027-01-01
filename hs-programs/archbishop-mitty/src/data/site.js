// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read from here. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
// The school calls the program Women's Basketball. That is the name everywhere on this site.

export const site = {
  slug: "archbishop-mitty",
  host: "mitty-monarchs-hoops.vercel.app",
  school: "Archbishop Mitty High School",
  schoolShort: "Archbishop Mitty",
  mascot: "Monarchs",
  mascotOne: "Monarch",
  sport: "Women's Basketball",
  name: "Archbishop Mitty",                           // pages add sport behind it
  siteName: "Archbishop Mitty Women's Basketball",    // browser title and footer
  town: "San Jose, California",
  address: "5000 Mitty Avenue, San Jose, CA 95129",
  gym: "Fien Gymnasium",
  league: "West Catholic Athletic League",
  leagueShort: "WCAL",
  firstSeason: "",                          // no source says when the first varsity season was. The earliest trace is the 1979 CCS playoffs
  season: "2026-27",
  timeZone: "America/Los_Angeles",
  description: "Schedule, roster, every season since 1979, six state championships, records and alumnae of Archbishop Mitty women's basketball.",

  logo: "/logo.png",                        // the AM athletics mark from the school's site, 267 px: never draw it larger
  logoPaper: "",                            // the round mark reads on black, on gold and on white
  logoShape: "",
  mark: "/mark.png",

  hero: {
    place: "San Jose, California",
    line: "Six state championships. 34 Central Coast Section titles, a California record.",
    photo: "/photos/2027-sweet-sixteen-champions.jpg", w: 1194, h: 768,
    alt: "The 2026-27 team behind a banner that reads La Jolla Country Day School, Sweet Sixteen Invitational Tournament, Champions",
    caption: "The 2026-27 Monarchs, La Jolla Country Day Sweet 16 champions, December 2026",
  },

  footWord: "MONARCHS",
  statsName: "Monarch Stats",

  // The accounts the school prints on its athletics page. It prints none for the team itself.
  tickets: "https://gofan.co/app/school/CA22858",   // the "Event Tickets" link on the school's Women's Basketball page
  social: [
    { label: "Instagram", handle: "@amhsathletics", url: "https://www.instagram.com/amhsathletics/", by: "school" },
    { label: "X", handle: "@amhsathletics", url: "https://twitter.com/amhsathletics", by: "school" },
    { label: "YouTube", handle: "AMHS Live", url: "https://www.youtube.com/amhslive", by: "school" },
  ],
  followLine: "The athletic department's accounts, as the school lists them.",

  sources: ["the school", "the Central Coast Section", "the West Catholic Athletic League", "Cal-Hi Sports", "MaxPreps", "High School On SI", "college athletics sites"],
  photoSources: [],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
export const look = {
  bar: "crest",            // the round mark hangs over the edge of the black bar
  next: "row",
  banners: "rafters",      // six state banners, large
  roster: "numbers",
  coach: "record",
  spark: "fill",
};

// ─── Color grounds of the frame ──────────────────────────────
export const grounds = {
  mast: "deep",
  heads: "band",
  foot: "deep",
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: true, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // five names and two totals: they are a group in the record book, not a page
    nextlevel: true, alumni: true,
    rosters: true, playoffs: true, honors: true, rivalry: true,
    jerseys: false,         // numbers are known for two seasons only
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    nextGame: true, countdown: true, lastResult: true, ticker: true, countUp: true, banners: true, titlePhoto: true, feature: true, upcoming: true,
    seasonNumbers: true, leaders: true, roster: true, chase: false, coach: true, onThisDate: true, alumni: true, press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "standings", label: "Standings" },
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Coach Phillips" },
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
  { label: "Alumnae", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
  ]},
  { label: "More", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
    { id: "camps", label: "Camps" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
export const ticker = [];
export const countUp = [];
export const chase = [];          // no milestone bars: the coach's count is told in words (Signature.jsx)

// Not used: the home page has its own photo block (src/home/HomeFloor.jsx).
export const homeFeature = null;

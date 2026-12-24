// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Every value below is a PLACEHOLDER for a made up program. Replace all of it.

export const site = {
  slug: "template-high",                    // folder name and file name stem (calendar file, storage keys)
  school: "Template High School",
  schoolShort: "Template High",             // how the program is said out loud
  mascot: "Hawks",                          // plural
  mascotOne: "Hawk",                        // singular, used in a few headings
  sport: "Boys Basketball",
  name: "Template High Hawks",              // team name in sentences
  siteName: "Template High Hawks Basketball", // browser title and footer
  town: "Sampleville, ST",
  address: "100 Example Avenue, Sampleville, ST 00000",
  gym: "Example Fieldhouse",
  league: "Sample Valley Conference",
  leagueShort: "SVC",
  division: "North Division",               // "" when the league has no divisions
  classification: "State Association Class 5A",
  firstSeason: "1961-62",                   // "" when unknown
  season: "2026-27",                        // the season the schedule and roster belong to
  timeZone: "America/New_York",             // IANA zone the school plays in
  description: "Placeholder program site: schedule, roster, every season, championships, records and alumni for Template High Hawks boys basketball.",

  logo: "/logo.svg",                        // transparent, made for dark backgrounds, shown BIG
  logoRatio: 1,                             // width divided by height of the logo file
  mark: "/mark.svg",                        // square icon for the browser tab

  // Home page hero. line2 is drawn as outlined letters. Leave a photo "" and the
  // hero falls back to the court line motif, which still looks finished.
  hero: {
    layout: "stack",                        // "stack" (logo over type), "split" (logo right) or "center"
    line1: "Hawk",
    line2: "Country",
    tags: ["Template High Boys Basketball", "2026 Conference Champions"],
    photoWide: "/photos/placeholder-wide.svg",
    photoTall: "/photos/placeholder-tall.svg",
    posWide: "50% 20%",
    posTall: "50% 20%",
    alt: "Placeholder team photo",
  },

  // Big faint word across the footer.
  footWord: "HAWK COUNTRY",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Hawks Stats",

  // Social accounts for the Follow page. Leave the list empty to show an honest empty state.
  social: [
    { label: "Instagram", handle: "@templatehawks", url: "https://example.com/instagram" },
    { label: "X", handle: "@templatehawks", url: "https://example.com/x" },
    { label: "YouTube", handle: "Template Hawks TV", url: "https://example.com/youtube" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, the home page links
// and the address bar (the address shows the "page not found" view).
// home: false removes that block from the home page.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: true, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: true,          // who wore it. Needs src/data/jerseys.js with real numbers
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true,        // live clock to the next game
    lastResult: true,       // strip with the latest final score
    ticker: true,           // slow marquee of titles
    countUp: true,          // big numbers that count up once
    chase: true,            // milestone bars
    banners: true,          // banner wall preview
    feature: true,          // photo beside a big number (homeFeature below)
    upcoming: true,         // next few games
    onThisDate: true,       // nearest date from moments.js
    alumni: true,           // alumni in college strip
    press: true,            // latest press rows
    photoWall: true,        // four photos from photos.js
    teamRoom: true,         // numbered lines into the team room
  },
  editNote: true,           // "Edit this site" explainer on the Team Room page
};

// ─── Menu ────────────────────────────────────────────────────
// A page that is switched off above drops out on its own. Labels may use
// {mascot}, {league} and {stats}.
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "standings", label: "Standings" },
    { id: "lastseason", label: "Season Recap" },
    { id: "press", label: "In the Press" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "coach", label: "Head Coach" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "records", label: "Record Book" },
    { id: "thousand", label: "1,000 Point Club" },
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "rivalry", label: "Head to Head" },
    { id: "jerseys", label: "Who Wore It" },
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
// ticker: leave [] and the site builds it from titles.js and seasons.js.
export const ticker = [];

// countUp: leave [] and the site builds it from the data (titles by level, all
// time wins, head coach wins, players in college). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for head coach wins, all time wins
// and the next title of each level. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Defending champions",
  big: "24-5",
  title: "A banner year, start to finish",
  text: "Placeholder paragraph. Two or three sentences about last season, in the program's own words and from a source in research/REPORT.md.",
  photo: "/photos/placeholder-tall.svg",
  pos: "50% 20%",
  alt: "Placeholder photo",
  caption: "March 2026",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "Every season", href: "/seasons" }],
};

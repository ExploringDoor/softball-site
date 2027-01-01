// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// The school's brand guide asks for "St. Vincent-St. Mary" or "STVM" and no other short form.

export const site = {
  slug: "st-vincent-st-mary",
  host: "stvm-hoops.vercel.app",
  school: "St. Vincent-St. Mary High School",
  schoolShort: "STVM",
  mascot: "Fighting Irish",
  mascotOne: "",
  sport: "Boys Basketball",
  name: "St. Vincent-St. Mary Fighting Irish",
  siteName: "St. Vincent-St. Mary Fighting Irish Basketball",
  town: "Akron, OH",
  address: "15 North Maple Street, Akron, OH 44303",
  gym: "LeBron James Arena",
  league: "",                               // independent: no league and no standings table
  leagueShort: "",
  firstSeason: "",                          // no source says when the program started
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every season, 11 state championships, the record book and alumni of St. Vincent-St. Mary Fighting Irish boys basketball in Akron, Ohio.",

  logo: "/logo.png",                        // the school's athletics mark, as the school publishes it
  logoPaper: "",
  logoShape: "",
  mark: "/logo.png",

  // Read by src/home/Hero.jsx.
  hero: {
    name: ["St. Vincent-", "St. Mary"],     // where the name may break
    sub: "Fighting Irish Boys Basketball",
    place: "Akron, Ohio",
    photo: "/photos/500-n21.jpg", w: 1600, h: 1067,
    alt: "Players and an assistant coach celebrate beside head coach Dru Joyce, who holds a basketball next to a framed jersey that reads Coach Dru, 500 career wins",
    caption: "Win 500 for Coach Dru Joyce, March 3, 2026",
  },

  footWord: "IRISH",
  statsName: "Irish Stats",

  // Handles as the school's athletics site prints them.
  social: [
    { label: "Instagram, boys basketball", handle: "@stvmbbk", url: "https://www.instagram.com/stvmbbk/" },
    { label: "Instagram, STVM athletics", handle: "@stvm_athletics", url: "https://www.instagram.com/stvm_athletics/" },
    { label: "X, STVM athletics", handle: "@STVMAthletics", url: "https://x.com/STVMAthletics" },
    { label: "Live video", handle: "Hudl Fan, St. Vincent-St. Mary High School", url: "https://fan.hudl.com/usa/oh/akron/organization/17242/st-vincent-st-mary-high-school" },
    { label: "Tickets", handle: "The school's box office on Hometown Ticketing", url: "https://events.hometownticketing.com/boxoffice/stvm/L2VtYmVkL2FsbD90aWxlX2l0ZW09Mg%3D%3D" },
    { label: "School athletics site", handle: "stvmathletics.com", url: "https://www.stvmathletics.com/winter/basketball-boys/" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
export const look = {
  bar: "crest",
  next: "row",
  banners: "rafters",
  roster: "faces",
  coach: "wide",
  spark: "fill",
};

// ─── Color grounds of the frame ──────────────────────────────
export const grounds = {
  mast: "field",            // top bar and menu: the school's green
  heads: "band",            // heading of every inner page
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rosters: true,          // off by itself: no past roster has been found
    playoffs: true,
    honors: true,
    rivalry: true,
    jerseys: true,
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    nextGame: true, countdown: true, lastResult: true, ticker: true, countUp: true, banners: true,
    titlePhoto: true, feature: true, upcoming: true, seasonNumbers: true, leaders: true, roster: true,
    chase: true, coach: true, onThisDate: true, alumni: true, press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
  // No source prints an all time record and 26 seasons have none, so the site shows no program total.
  programTotal: false,
};

// ─── Menu ────────────────────────────────────────────────────
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "coach", label: "Coach Dru Joyce" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "lastseason", label: "2025-26 Recap" },
    { id: "photos", label: "Photos" },
    { id: "press", label: "In the Press" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "Championships" },
    { id: "history", label: "Program History" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Tournament Game" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "All-Ohio and Honors" },
    { id: "rivalry", label: "Head to Head" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "thousand", label: "1,000 Point Club" },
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
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// The ticker is written in HomePage.jsx, where the coach's win total is counted.
export const ticker = [];
export const countUp = [];
export const chase = [];

// Not used on this site: team photos are never cropped, so they go in the photo wall.
export const homeFeature = null;

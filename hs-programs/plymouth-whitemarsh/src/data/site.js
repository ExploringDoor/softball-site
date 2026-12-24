// SITE IDENTITY, MENU AND SWITCHES for Plymouth Whitemarsh boys basketball.
// Every fact here has a source in research/REPORT.md.

export const site = {
  slug: "plymouth-whitemarsh",
  school: "Plymouth Whitemarsh High School",
  schoolShort: "Plymouth Whitemarsh",
  mascot: "Colonials",
  mascotOne: "Colonial",
  sport: "Boys Basketball",
  name: "Plymouth Whitemarsh Colonials",
  siteName: "PW Colonials Boys Basketball",
  town: "Plymouth Meeting, PA",
  address: "201 East Germantown Pike, Plymouth Meeting, PA 19462",
  gym: "Gym West",
  league: "Suburban One League",
  leagueShort: "SOL",
  division: "Liberty Division",
  classification: "PIAA District 1, Class 6A",
  firstSeason: "1954-55",
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Plymouth Whitemarsh Colonials boys basketball: schedule, roster, every season since 1954-55, three state titles, the record book and alumni. A sample site.",

  logo: "/logo-pw.png",                     // the school's block PW (athletics site), shown on a white plate
  logoRatio: 1,
  heroLogo: "/logo-wordmark.jpg",           // the school's PW Colonials wordmark with the star
  mark: "/mark.png",

  hero: {
    layout: "split",
    kicker: "Home of the",
    line1: "PW",
    line2: "Colonials",
    tags: ["A Tradition of Excellence", "State champions 1963, 1997, 2010"],
    photoWide: "/photos/2025-district-final-student-section.jpg",
    photoTall: "/photos/2025-district-final-student-section.jpg",
    posWide: "50% 38%",
    posTall: "64% 30%",
    alt: "A Colonials guard brings the ball up in front of a student section dressed in red at Hagan Arena",
  },

  footWord: "HOME OF THE COLONIALS",
  statsName: "Colonials Stats",

  social: [
    { label: "Instagram", handle: "@colonialsbasketball", url: "https://www.instagram.com/colonialsbasketball/" },
    { label: "X", handle: "@PWHSBasketball", url: "https://twitter.com/pwhsbasketball" },
    { label: "Facebook", handle: "PW basketball group", url: "https://www.facebook.com/groups/838109069649767" },
  ],
  // Where the program already lives online, shown on the Follow page.
  links: [
    { label: "Camp registration", note: "The program's own camp site", url: "https://www.pwhoops.com/" },
    { label: "Tickets", note: "Plymouth Whitemarsh athletics", url: "https://www.pwathletics.org/ticketing" },
    { label: "Scores and stats", note: "MaxPreps team page", url: "https://www.maxpreps.com/pa/plymouth-meeting/plymouth-whitemarsh-colonials/basketball/" },
  ],
  // The all time won-lost record is not published and only 27 seasons have a
  // confirmed record, so the site never shows an all time total.
  showProgramRecord: false,
};

export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rivalry: true,
    jerseys: false,
    camps: true, store: true, sponsors: false, support: false,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true, lastResult: true, ticker: true, countUp: true, chase: true, banners: true,
    feature: true, upcoming: true, onThisDate: true, alumni: true, press: true, photoWall: true, teamRoom: true,
  },
  editNote: true,
};

export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "2025-26 Recap" },
    { id: "press", label: "In the Press" },
    { id: "coach", label: "Coach Donofrio" },
    { id: "coaching", label: "Coaching Staff" },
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
    { id: "contact", label: "Contact" },
  ]},
];

// Titles and strong years only. No disputed number goes in the ticker.
export const ticker = [
  "3 STATE CHAMPIONSHIPS", "1963", "1997", "2010", "8 DISTRICT 1 TITLES", "30 LEAGUE TITLES",
  "2026 DISTRICT 1 6A CHAMPIONS", "24-0 IN 1963", "30-2 IN 2010", "PENNSYLVANIA COACH OF THE YEAR", "A TRADITION OF EXCELLENCE",
];

// True numbers: titles from titles.js counts, seasons since 1954-55, alumni who played for pay.
export const countUp = [
  { n: 3, label: "State championships" },
  { n: 8, label: "District 1 titles" },
  { n: 30, label: "League titles" },
  { n: 73, label: "Seasons since 1954-55" },
  { n: 5, label: "Alumni who turned pro" },
];

// Leave [] so the bars are worked out from coaches.js and titles.js.
export const chase = [];

export const homeFeature = {
  kicker: "District 1 6A champions",
  big: "25-6",
  title: "Down 13 at the half, champions at the horn",
  text: "On March 1, 2026 the top seeded Colonials trailed Coatesville 42-29 at halftime of the District 1 final at Hagan Arena, gave up 10 points the rest of the way and won 56-52. They went 10-0 in the Liberty Division, reached the state quarterfinals, and their coach was named Pennsylvania Coach of the Year.",
  photo: "/photos/2026-moore-sajid.jpg",
  pos: "50% 20%",
  alt: "Assistant coach Chuck Moore with Mani Sajid, the program scoring leader",
  caption: "Chuck Moore and Mani Sajid, 2026",
  buttons: [{ label: "2025-26 game by game", href: "/lastseason" }, { label: "All 43 banners", href: "/championships" }],
};

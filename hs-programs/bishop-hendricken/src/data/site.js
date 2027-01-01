// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//

import { pics } from "./pictures.js";

export const site = {
  slug: "bishop-hendricken",
  host: "hendricken-hoops.vercel.app",
  school: "Bishop Hendricken High School",
  schoolShort: "Hendricken",
  mascot: "Hawks",
  mascotOne: "Hawk",
  sport: "Boys Basketball",
  name: "Hendricken Hawks",
  siteName: "Hendricken Hawks Basketball",
  town: "Warwick, RI",
  address: "2615 Warwick Avenue, Warwick, RI 02889",
  gym: "Ray Pepin Gymnasium",
  court: "Jamal Gomes '91 Court",
  league: "Rhode Island Interscholastic League, Division I",
  leagueShort: "Division I",
  firstSeason: "1960-61",
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, all 66 seasons, 21 state championships, every playoff game, records and alumni of Bishop Hendricken Hawks boys basketball.",

  // The athletics mark (the hawk on BH) as the head coach's camp site shows it. Transparent, with its
  // own white and gold outline, so one file reads on green, on paper and on the dark ground.
  logo: "/logo.png",
  logoPaper: "",
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    line: "21 state championships",
    asOf: "2027-01-01",                       // the day the schedule and record were last read
    // The one game picture of a Hawk in a Hendricken uniform that may be shown: the 2005 state final.
    photo: { ...pics.final2005, credit: "Photo: Nick Murgo / WarwickPhotos, CC BY-SA 4.0." },
  },

  footWord: "HAWK COUNTRY",
  statsName: "Hawk Stats",

  // Handles as printed on the school's athletics page. Each link was opened on Jan. 1, 2027: the
  // program's own Instagram, the athletics department's Instagram, the school's X account (its
  // name there is Bishop Hendricken High School, so it is not called an athletics account) and
  // the school's NFHS Network page.
  social: [
    { label: "Instagram", handle: "@bishophendrickenbball", url: "https://www.instagram.com/bishophendrickenbball/" },
    { label: "Athletics on Instagram", handle: "@hendricken_athletics", url: "https://www.instagram.com/hendricken_athletics/" },
    { label: "The school on X", handle: "@HendrickenHawks", url: "https://x.com/HendrickenHawks" },
    { label: "Watch live", handle: "NFHS Network", url: "https://www.nfhsnetwork.com/schools/bishop-hendricken-high-school-warwick-ri" },
  ],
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
  bar: "crest",             // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "line",               // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "wall",             // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "list",             // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "record",          // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "field",            // top bar and menu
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
    games: true,            // every game on file, searchable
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
    { id: "lastseason", label: "Last Season" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
    { id: "press", label: "In the Press" },
  ]},
  { label: "History", children: [
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "games", label: "Game Finder" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "records", label: "Record Book" },
    { id: "honors", label: "Honors" },
    { id: "history", label: "Program History" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "thousand", label: "1,000 Point Club" },
    { id: "rivalry", label: "Head to Head" },
  ]},
  { label: "Team Room", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
    { id: "alerts", label: "Game Alerts" },
  ]},
  { label: "More", children: [
    { id: "camps", label: "Camps" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// ticker: leave [] and the site builds it from titles.js and seasons.js. No win total here:
// the league total (829-259 through 2025-26) is our own sum of the yearly standings, no source
// prints it, so it never goes in the ticker, a count up or a bar.
export const ticker = [
  "21 STATE CHAMPIONSHIPS", "SEVEN IN A ROW, 2004 TO 2010", "NEW ENGLAND CHAMPIONS 1979", "15 STATE TITLES UNDER COACH GOMES",
  "PLAYING SINCE 1960", "HAWK COUNTRY", "2023 STATE CHAMPIONS",
];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 21, label: "State championships" },
  { n: 31, label: "State finals played" },
  { n: 15, label: "State titles under Coach Gomes" },
  { n: 17, label: "1,000 point scorers" },
  { n: 67, label: "Seasons since 1960" },
];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Not used: there is no team photo that may be shown.
export const homeFeature = null;

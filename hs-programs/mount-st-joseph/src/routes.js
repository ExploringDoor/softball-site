// SITE ADDRESSES: every page id, its address (/<id>) and its browser title.
// "home" lives at "/". Season pages live at /season-2025-26 (last season too: /lastseason
// leads there), player pages at /player/first-last. A page also needs its component in App.jsx.
import { site } from "./data/site";
import { headCoach } from "./data/coaches";
import { lastSeason } from "./data/lastSeason";
import { fill } from "./lib/format";
import { playerBySlug } from "./lib/players";

export const routes = {
  home: { title: site.siteName },
  schedule: { title: "Schedule" },
  roster: { title: "Roster" },
  coaching: { title: "Coaching Staff" },
  coach: { title: headCoach && headCoach.name ? `Coach ${headCoach.name}` : "Head Coach" },
  news: { title: "News" },
  lastseason: { title: "Season Recap" },
  standings: { title: "Standings" },
  press: { title: "In the Press" },
  photos: { title: "Photos" },
  history: { title: "Program History" },
  championships: { title: "Championships" },
  seasons: { title: "Every Season" },
  games: { title: `Every ${site.leagueShort} Game` },
  playoffs: { title: "Every Playoff Game" },
  records: { title: "Record Book" },
  thousand: { title: "1,000 Point Club" },
  honors: { title: "Honors" },
  rosters: { title: "Past Rosters" },
  nextlevel: { title: "Next Level" },
  alumni: { title: "All Time Greats" },
  rivalry: { title: "Head to Head" },
  jerseys: { title: "Who Wore It" },
  camps: { title: "Camps and Clinics" },
  store: { title: "Team Store" },
  sponsors: { title: "Sponsors" },
  support: { title: fill("Support the {mascot}") },
  follow: { title: fill("Follow the {mascot}") },
  contact: { title: "Contact" },
  policies: { title: "Policies" },
  teamroom: { title: "Team Room" },
  playbook: { title: "Team Playbook" },
  alerts: { title: "Game Alerts" },
  stats: { title: `${site.statsName}: How It Works` },
};

// The two kinds of address that are made from data.
export const isSeason = (id) => /^season-\d{4}-\d{2}$/.test(id);
export const isPlayer = (id) => /^player\/[a-z0-9-]+$/.test(id);

export const lastSeasonId = lastSeason && lastSeason.season ? `season-${lastSeason.season}` : "";
const real = (id) => (id === "lastseason" && lastSeasonId) || id;
export const pathFor = (id) => (id === "home" ? "/" : `/${real(id)}`);
// "/News/" becomes "news", "/" becomes "home". Unknown addresses come back as they
// are, so the app can show its "page not found" view.
export const idFromPath = (pathname) =>
  real(String(pathname || "/").replace(/(\/index)?\.html$/i, "").replace(/^\/+|\/+$/g, "").toLowerCase()) || "home";
export const titleFor = (id) => {
  if (id === "home") return site.siteName;
  const p = isPlayer(id) ? playerBySlug(id.slice(7)) : null;
  const words = p ? `${p.name}${p.num ? `, No. ${p.num}` : ""}` : isSeason(id) ? `The ${id.slice(7)} Season` : (routes[id] || {}).title;
  return words ? `${words} | ${site.siteName}` : site.siteName;
};

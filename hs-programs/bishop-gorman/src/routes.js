// SITE ADDRESSES: every page id, its address (/<id>) and its browser title.
// "home" lives at "/". Season pages live at /season-2025-26.
import { site } from "./data/site";
import { headCoach } from "./data/coaches";
import { roster } from "./data/roster";
import { fill, slug } from "./lib/derive";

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
  records: { title: "Record Book" },
  thousand: { title: "1,000 Point Club" },
  nextlevel: { title: "Next Level" },
  alumni: { title: "All Time Greats" },
  rivalry: { title: "Rivals and Head to Head" },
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

// Player pages live at /player/first-last, one for every name on this season's roster.
export const playerSlug = (name) => slug(name);
export const playerPath = (name) => `/player/${slug(name)}`;
export const playerFromId = (id) => (/^player\/[a-z0-9-]+$/.test(String(id)) ? roster.find((p) => slug(p.name) === String(id).slice(7)) || null : null);
export const isRoute = (id) => typeof id === "string" && (Object.prototype.hasOwnProperty.call(routes, id) || /^season-\d{4}-\d{2}$/.test(id) || !!playerFromId(id));
export const pathFor = (id) => (id === "home" ? "/" : `/${id}`);
// "/News/" becomes "news", "/" becomes "home". Unknown addresses come back as they
// are so the app can show its "page not found" view.
export const idFromPath = (pathname) => {
  const s = String(pathname || "/").replace(/\/index\.html$/i, "").replace(/\.html$/i, "").replace(/^\/+|\/+$/g, "").toLowerCase();
  return s === "" ? "home" : s;
};
export const titleFor = (id) => {
  if (/^season-/.test(id)) return `The ${id.slice(7)} Season | ${site.siteName}`;
  if (playerFromId(id)) return `${playerFromId(id).name}, No. ${playerFromId(id).num} | ${site.siteName}`;
  if (!isRoute(id) || id === "home") return site.siteName;
  return `${routes[id].title} | ${site.siteName}`;
};

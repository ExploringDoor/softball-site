// The frame of the site: top bar, menu, the page on screen, footer.
// Pages switch without a reload and every page has a real address (/schedule).
import { Component, useState, useRef, useEffect, useLayoutEffect } from "react";
import { site, nav, credit, grounds, look } from "./data/site";
import { routes, isSeason, isPlayer, pathFor, idFromPath, titleFor, lastSeasonId } from "./routes";
import { fill, pageOn, pagesOn, linkOn } from "./lib/derive";
import { PageHead, Buttons, Logo } from "./shared/ui";
import { ViewerHost } from "./shared/photos";

import HomePage from "./pages/HomePage";
import SchedulePage from "./pages/SchedulePage";
import RosterPage from "./pages/RosterPage";
import PlayerPage from "./pages/PlayerPage";
import CoachingPage from "./pages/CoachingPage";
import CoachPage from "./pages/CoachPage";
import NewsPage from "./pages/NewsPage";
import SeasonPage from "./pages/SeasonPage";
import StandingsPage from "./pages/StandingsPage";
import PressPage from "./pages/PressPage";
import PhotosPage from "./pages/PhotosPage";
import HistoryPage from "./pages/HistoryPage";
import ChampionshipsPage from "./pages/ChampionshipsPage";
import SeasonsPage from "./pages/SeasonsPage";
import PlayoffsPage from "./pages/PlayoffsPage";
import RecordBookPage from "./pages/RecordBookPage";
import ThousandClubPage from "./pages/ThousandClubPage";
import HonorsPage from "./pages/HonorsPage";
import RostersPage from "./pages/RostersPage";
import NextLevelPage from "./pages/NextLevelPage";
import AlumniPage from "./pages/AlumniPage";
import RivalryPage from "./pages/RivalryPage";
import JerseysPage from "./pages/JerseysPage";
import CampsPage from "./pages/CampsPage";
import StorePage from "./pages/StorePage";
import SponsorsPage from "./pages/SponsorsPage";
import SupportPage from "./pages/SupportPage";
import FollowPage from "./pages/FollowPage";
import ContactPage from "./pages/ContactPage";
import PoliciesPage from "./pages/PoliciesPage";
import TeamRoomPage from "./pages/TeamRoomPage";
import PlaybookPage from "./pages/PlaybookPage";
import AlertsPage from "./pages/AlertsPage";
import StatsPage from "./pages/StatsPage";

const PAGES = {
  home: HomePage, schedule: SchedulePage, roster: RosterPage, coaching: CoachingPage, coach: CoachPage,
  news: NewsPage, standings: StandingsPage, press: PressPage, photos: PhotosPage,
  history: HistoryPage, championships: ChampionshipsPage, seasons: SeasonsPage, playoffs: PlayoffsPage,
  records: RecordBookPage, thousand: ThousandClubPage, honors: HonorsPage, rosters: RostersPage,
  nextlevel: NextLevelPage, alumni: AlumniPage, rivalry: RivalryPage, jerseys: JerseysPage,
  camps: CampsPage, store: StorePage, sponsors: SponsorsPage, support: SupportPage, follow: FollowPage,
  contact: ContactPage, policies: PoliciesPage, teamroom: TeamRoomPage, playbook: PlaybookPage, alerts: AlertsPage,
  stats: StatsPage,
};
// The component for an address, or null when it does not exist or is switched off.
const pageFor = (id) => {
  const Page = isSeason(id) ? SeasonPage : isPlayer(id) ? PlayerPage : Object.prototype.hasOwnProperty.call(PAGES, id) ? PAGES[id] : null;
  return Page && pageOn(id) ? Page : null;
};
const here = () => idFromPath(window.location.pathname);

// The menu with switched off pages removed, and groups that end up empty dropped.
const link = (item) => ({ ...item, label: fill(item.label) });
const MENU = nav.map((item) => (item.children ? { ...link(item), children: item.children.filter((c) => pageOn(c.id)).map(link) } : link(item)))
  .filter((item) => (item.children ? item.children.length > 0 : pageOn(item.id)));
const SINGLES = [{ id: "home", label: "Home" }, ...MENU.filter((item) => !item.children)];
const GROUPS = MENU.filter((item) => item.children);
// Which menu link lights up: a page that is not in the menu lights the one it hangs off.
const IN_MENU = new Set(MENU.flatMap((item) => (item.children ? item.children.map((c) => c.id) : [item.id])));
const PARENT = { playoffs: "history", thousand: "history", honors: "history", rosters: "history", rivalry: "history", jerseys: "history", press: "news", sponsors: "support", alerts: "teamroom", lastseason: "seasons" };
const litFor = (page) => { const id = isPlayer(page) ? "roster" : page === lastSeasonId ? "lastseason" : isSeason(page) ? "seasons" : page; return IN_MENU.has(id) ? id : PARENT[id] || id; };
// The crest bar has half of the menu on each side of the logo.
const HALVES = look.bar === "crest" ? [MENU.slice(0, Math.ceil(MENU.length / 2)), MENU.slice(Math.ceil(MENU.length / 2))] : [MENU];

// Footer links: three short lists, only pages that are on.
const FOOT = [
  ["Season", ["schedule", "roster", "news", "standings"]],
  ["Program", ["history", "championships", "seasons", "records"]],
  ["Team", ["teamroom", "camps", "support", "contact"]],
].map(([head, ids]) => [head, ids.filter(pageOn)]).filter(([, ids]) => ids.length);
const SHORT = { camps: "Camps", support: "Support", history: "History" };
const BAR = `bar-${look.bar || "paper"}${site.logoShape === "wide" ? " wide-logo" : ""}`;

const NotFound = () => (
  <PageHead kicker="404" title="Page not found" sub="That address is not part of this site. Try one of these.">
    <Buttons items={[["Home", "/"], ["Schedule", "/schedule"], ["History", "/history"]]} />
  </PageHead>
);

// One broken row in a data file never takes the whole site down: that page says so, the top bar
// and the footer stay. tools/audit.js reports it.
class Safe extends Component {
  constructor(props) { super(props); this.state = { broken: false }; }
  static getDerivedStateFromError() { return { broken: true }; }
  render() {
    return this.state.broken ? (
      <div data-broken><PageHead kicker="Sorry" title="This page did not load" sub="The rest of the site works. Try one of these.">
        <Buttons items={[["Home", "/"], ["Schedule", "/schedule"], ["History", "/history"]]} />
      </PageHead></div>
    ) : this.props.children;
  }
}

export default function App() {
  const [page, setPage] = useState(here);
  const [open, setOpen] = useState(false); // the phone menu
  const [drop, setDrop] = useState(null);  // which top menu is open, one at a time
  const [low, setLow] = useState(false);   // scrolled down: the crest pulls back into the bar
  const spot = useRef({ y: 0, hash: window.location.hash }); // where the next page opens

  const goTo = (id, hash = "") => {
    setOpen(false); setDrop(null);
    if (id === page && !hash) { window.scrollTo(0, 0); return; }
    // Remember how far down this page was, so the back button returns to the same spot.
    window.history.replaceState({ y: window.scrollY }, "");
    if (window.location.pathname !== pathFor(id) || hash) window.history.pushState(null, "", pathFor(id) + hash);
    spot.current = { y: 0, hash };
    setPage(id);
  };
  const goToRef = useRef(goTo);
  goToRef.current = goTo;

  // Back and forward buttons.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const onPop = (e) => { spot.current = { y: (e.state && e.state.y) || 0, hash: "" }; setOpen(false); setPage(here()); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  // A page opens at the top, where it was left, or at the part its link names (/photos#media-day).
  useLayoutEffect(() => {
    const at = spot.current.hash.length > 1 && document.getElementById(decodeURIComponent(spot.current.hash.slice(1)));
    if (at) at.scrollIntoView(); else window.scrollTo(0, spot.current.y);
  }, [page]);
  useEffect(() => {
    document.title = pageFor(page) ? titleFor(page) : `Page Not Found | ${site.siteName}`;
    // "/lastseason" and "/News/" show the real address of the page they open.
    if (pageFor(page) && window.location.pathname !== pathFor(page)) window.history.replaceState(window.history.state, "", pathFor(page) + window.location.hash);
  }, [page]);
  useEffect(() => {
    if (look.bar !== "crest") return undefined;
    const onScroll = () => setLow(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // The page behind the open phone menu stands still.
  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    return () => document.documentElement.classList.remove("locked");
  }, [open]);

  // Plain <a href="/schedule"> links anywhere on the site switch pages without a reload.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.getAttribute("href"), window.location.href);
      if (url.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) return; // a jump inside the page
      e.preventDefault();
      goToRef.current(idFromPath(url.pathname), url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // For tools/audit.js while building. The whole block drops out of the production build.
  useEffect(() => {
    if (import.meta.env.DEV) {
      window.__site = { pages: pagesOn, on: linkOn, go: (address) => goToRef.current(idFromPath(address)), check: () => import("./lib/check") };
    }
  }, []);

  // Top menus open on hover or click. Leaving one waits a moment, so a slightly crooked
  // move down to the links keeps it open. A click outside or Escape closes it.
  const leave = useRef(null);
  const openDrop = (label) => { clearTimeout(leave.current); setDrop(label); };
  const leaveDrop = (label) => { clearTimeout(leave.current); leave.current = setTimeout(() => setDrop((d) => (d === label ? null : d)), 450); };
  useEffect(() => {
    if (!drop) return undefined;
    const onDown = (e) => { if (!e.target.closest || !e.target.closest(".nav-item.open")) setDrop(null); };
    const onKey = (e) => { if (e.key === "Escape") setDrop(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [drop]);

  const Page = pageFor(page), lit = litFor(page);
  const on = (item) => ((item.children ? item.children.some((c) => c.id === lit) : item.id === lit) ? "on" : "");
  const menu = (items) => (
    <nav className="nav" aria-label="Main">
      {items.map((item) => item.children ? (
        <div className={`nav-item${drop === item.label ? " open" : ""}`} key={item.label} onMouseEnter={() => openDrop(item.label)} onMouseLeave={() => leaveDrop(item.label)}>
          <button type="button" className={`nav-link ${on(item)}`} aria-haspopup="true" aria-expanded={drop === item.label} onClick={() => openDrop(item.label)}>{item.label}</button>
          <div className="nav-drop">{item.children.map((c) => <a key={c.id} href={pathFor(c.id)} className={on(c)} onClick={() => setDrop(null)}>{c.label}</a>)}</div>
        </div>
      ) : <div className="nav-item" key={item.id}><a className={`nav-link ${on(item)}`} href={pathFor(item.id)}>{item.label}</a></div>)}
    </nav>
  );

  return (
    <>
      <header className={`mast ${grounds.mast} ${BAR}${low || open || page !== "home" ? " low" : ""}`}>
        <div className="wrap mast-in">
          {HALVES.length > 1 && menu(HALVES[0])}
          <a className="brand" href="/" aria-label={`${site.siteName} home`}>
            <Logo />
            {/* The school's own wordmark, at a size where the small file is sharp. It is navy, so it only stands on the light bar. */}
            {site.wordmark && <img className="wordmark" src={site.wordmark} alt={site.school} width="128" height="44" />}
            {look.bar === "paper" && <div>{!site.wordmark && <b>{site.schoolShort}</b>}<span>{site.mascot} Basketball</span></div>}
          </a>
          {menu(HALVES[HALVES.length - 1])}
          <button type="button" className="burger" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Menu"}</button>
          {look.bar === "crest" && pageOn("schedule") && <a className="bar-link" href="/schedule">Schedule</a>}
        </div>
        <div id="drawer" className={`drawer${open ? " open" : ""}`}>
          <div className="drawer-top">{SINGLES.map((item) => <a key={item.id} href={pathFor(item.id)} className={on(item)}>{item.label}</a>)}</div>
          {GROUPS.map((item) => (
            <div key={item.label}>
              <h4>{item.label}</h4>
              <div className="drawer-list">{item.children.map((c) => <a key={c.id} href={pathFor(c.id)} className={on(c)}>{c.label}</a>)}</div>
            </div>
          ))}
        </div>
      </header>

      <main className="page" data-page={pathFor(page)}>{Page ? <Safe key={page}><Page id={page} /></Safe> : <NotFound />}</main>
      <ViewerHost />

      <footer className={`foot ${grounds.foot}${site.logoShape === "wide" ? " wide-logo" : ""}`} data-word={site.footWord || ""}>
        <div className="wrap foot-in">
          <div className="foot-id">
            <Logo alt={site.siteName} />
            {!site.logo && <div className="foot-name">{site.schoolShort} <span>{site.mascot}</span></div>}
            <p><b>{site.school}</b><br />{site.town}{site.league ? <><br />{site.league}</> : null}</p>
          </div>
          {FOOT.map(([head, ids]) => <div key={head}><h4>{head}</h4>{ids.map((id) => <a key={id} href={pathFor(id)}>{SHORT[id] || routes[id].title}</a>)}</div>)}
        </div>
        <div className="wrap foot-base">
          <span>Sample site built for {site.name} by <a href={credit.url} target="_blank" rel="noopener noreferrer">{credit.by}</a>. Not the school's official site.{pageOn("policies") && <> <a href="/policies">Policies</a></>}</span>
        </div>
      </footer>
    </>
  );
}

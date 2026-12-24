// The frame of the site: top bar, menu, the page on screen, footer.
// Pages switch without a reload and every page has a real address (/schedule).
import { useState, useRef, useEffect } from "react";
import { site, nav, credit } from "./data/site";
import { routes, pathFor, idFromPath, titleFor, playerOf } from "./routes";
import { fill, pageOn } from "./lib/derive";

import HomePage from "./pages/HomePage";
import SchedulePage from "./pages/SchedulePage";
import RosterPage from "./pages/RosterPage";
import CoachingPage from "./pages/CoachingPage";
import CoachPage from "./pages/CoachPage";
import NewsPage from "./pages/NewsPage";
import { LastSeasonPage, SeasonPage } from "./pages/SeasonPage";
import StandingsPage from "./pages/StandingsPage";
import PressPage from "./pages/PressPage";
import PhotosPage from "./pages/PhotosPage";
import HistoryPage from "./pages/HistoryPage";
import ChampionshipsPage from "./pages/ChampionshipsPage";
import SeasonsPage from "./pages/SeasonsPage";
import RecordBookPage from "./pages/RecordBookPage";
import ThousandClubPage from "./pages/ThousandClubPage";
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
import PlayerPage from "./pages/PlayerPage";

const PAGES = {
  home: HomePage, schedule: SchedulePage, roster: RosterPage, coaching: CoachingPage, coach: CoachPage,
  news: NewsPage, lastseason: LastSeasonPage, standings: StandingsPage, press: PressPage, photos: PhotosPage,
  history: HistoryPage, championships: ChampionshipsPage, seasons: SeasonsPage, records: RecordBookPage,
  thousand: ThousandClubPage, nextlevel: NextLevelPage, alumni: AlumniPage, rivalry: RivalryPage, jerseys: JerseysPage,
  camps: CampsPage, store: StorePage, sponsors: SponsorsPage, support: SupportPage, follow: FollowPage,
  contact: ContactPage, policies: PoliciesPage, teamroom: TeamRoomPage, playbook: PlaybookPage, alerts: AlertsPage,
  stats: StatsPage,
};

const isSeason = (id) => /^season-\d{4}-\d{2}$/.test(id);
const isPlayer = (id) => !!playerOf(id) && pageOn("roster");
const isPage = (id) => isPlayer(id) || ((Object.prototype.hasOwnProperty.call(PAGES, id) || isSeason(id)) && pageOn(id));
const pageFromLocation = () => idFromPath(window.location.pathname);

// The menu with switched off pages removed, and groups that end up empty dropped.
const MENU = nav
  .map((item) => (item.children ? { ...item, label: fill(item.label), children: item.children.filter((c) => c.href || pageOn(c.id)).map((c) => ({ ...c, label: fill(c.label) })) } : { ...item, label: fill(item.label) }))
  .filter((item) => (item.children ? item.children.length > 0 : pageOn(item.id)));

// Footer links: three short lists, only pages that are on.
const FOOT = [
  ["Season", ["schedule", "roster", "news", "nextlevel"]],
  ["Program", ["history", "championships", "seasons", "records"]],
  ["Team", ["teamroom", "camps", "support", "contact"]],
].map(([head, ids]) => [head, ids.filter(pageOn)]).filter(([, ids]) => ids.length);
const footLabel = { teamroom: "Team Room", camps: "Camps", support: "Support", seasons: "Every Season", history: "History", nextlevel: "Next Level" };

function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="kicker">404</div>
        <h1 className="page-title">Page not found</h1>
        <p className="page-sub">That address is not part of this site. Try one of these.</p>
        <div className="btn-row">
          <a className="btn" href="/">Home</a>
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
          {pageOn("history") && <a className="btn btn-line" href="/history">History</a>}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState(pageFromLocation);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(null); // which top menu is open, one at a time
  const leaveTimer = useRef(null);
  const openDrop = (label) => { clearTimeout(leaveTimer.current); setDrop(label); };
  // Leaving a menu waits a moment, so a slightly crooked move down to the links keeps it open.
  const leaveDrop = (label) => { clearTimeout(leaveTimer.current); leaveTimer.current = setTimeout(() => setDrop((d) => (d === label ? null : d)), 450); };

  const goTo = (id) => {
    setOpen(false); setDrop(null);
    if (id !== page) {
      if (window.location.pathname !== pathFor(id)) window.history.pushState(null, "", pathFor(id));
      setPage(id);
    }
    window.scrollTo(0, 0);
  };
  const goToRef = useRef(goTo);
  goToRef.current = goTo;

  // Back and forward buttons.
  useEffect(() => {
    const onPop = () => { setPage(pageFromLocation()); setOpen(false); window.scrollTo(0, 0); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Plain <a href="/schedule"> links anywhere on the site switch pages without a reload.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-out")) return;
      const url = new URL(a.getAttribute("href"), window.location.href);
      if (url.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.hash) return; // in-page anchor
      e.preventDefault();
      goToRef.current(idFromPath(url.pathname));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => { document.title = isPage(page) ? titleFor(page) : `Page Not Found | ${site.siteName}`; }, [page]);

  // Close the open menu on a click outside it or on Escape.
  useEffect(() => {
    if (!drop) return undefined;
    const onDown = (e) => { if (!e.target.closest || !e.target.closest(".nav-item.open")) setDrop(null); };
    const onKey = (e) => { if (e.key === "Escape") setDrop(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [drop]);

  const known = isPage(page);
  const PageComponent = known ? (isPlayer(page) ? PlayerPage : isSeason(page) ? SeasonPage : PAGES[page]) : null;
  const groupOn = (item) => (item.id ? item.id === page || (item.id === "roster" && isPlayer(page)) : item.children.some((c) => c.id && c.id === page));
  const label = (id) => footLabel[id] || routes[id].title;

  return (
    <>
      <header className="mast">
        <div className="wrap mast-in">
          <a className="brand" href="/" aria-label={`${site.siteName} home`}>
            <img src={site.logo} alt="" />
            <div><b>{site.schoolShort}</b><span>{site.brandSub || `${site.mascot} Basketball`}</span></div>
          </a>
          <nav className="nav" aria-label="Main">
            {MENU.map((item) => item.children ? (
              <div className={`nav-item${drop === item.label ? " open" : ""}`} key={item.label}
                onMouseEnter={() => openDrop(item.label)} onMouseLeave={() => leaveDrop(item.label)}>
                <button className={`nav-link${groupOn(item) ? " on" : ""}`} aria-haspopup="true" aria-expanded={drop === item.label}
                  onClick={() => openDrop(item.label)}>{item.label}</button>
                <div className="nav-drop">
                  {item.children.map((c) => c.href
                    ? <a key={c.href} href={c.href} data-out="">{c.label}</a>
                    : <a key={c.id} href={pathFor(c.id)} className={c.id === page ? "on" : ""} onClick={() => setDrop(null)}>{c.label}</a>)}
                </div>
              </div>
            ) : (
              <div className="nav-item" key={item.id}>
                <a className={`nav-link${groupOn(item) ? " on" : ""}`} href={pathFor(item.id)}>{item.label}</a>
              </div>
            ))}
          </nav>
          <button className="burger" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((o) => !o)}><i>{open ? "Close" : "Menu"}</i></button>
        </div>
        <div id="drawer" className={`drawer${open ? " open" : ""}`}>
          <a href="/" className={page === "home" ? "on" : ""}>Home</a>
          {MENU.map((item) => item.children ? (
            <div key={item.label}>
              <h4>{item.label}</h4>
              {item.children.map((c) => c.href
                ? <a key={c.href} href={c.href} data-out="">{c.label}</a>
                : <a key={c.id} href={pathFor(c.id)} className={c.id === page ? "on" : ""}>{c.label}</a>)}
            </div>
          ) : (
            <a key={item.id} href={pathFor(item.id)} className={item.id === page ? "on" : ""}>{item.label}</a>
          ))}
        </div>
      </header>

      <main>
        {PageComponent ? <PageComponent key={page} id={page} /> : <NotFound />}
      </main>

      <footer className="foot" data-word={site.footWord || ""}>
        <div className="wrap foot-in">
          <div className="foot-id">
            <img src={site.logo} alt={site.siteName} />
            <p><b style={{ color: "var(--heading)" }}>{site.school}</b><br />{site.town}{site.league ? <><br />{site.league}</> : null}</p>
          </div>
          {FOOT.map(([head, ids]) => (
            <div key={head}>
              <h4>{head}</h4>
              {ids.map((id) => <a key={id} href={pathFor(id)}>{label(id)}</a>)}
            </div>
          ))}
        </div>
        <div className="wrap foot-base">
          <span>Sample site built for {site.name} by <a href={credit.url} target="_blank" rel="noopener noreferrer">{credit.by}</a>. Not the school's official site.</span>
          {pageOn("policies") && <a href="/policies">Policies</a>}
        </div>
      </footer>
    </>
  );
}

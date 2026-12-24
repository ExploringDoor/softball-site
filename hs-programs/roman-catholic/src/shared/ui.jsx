// Small layout pieces every page uses, so all pages share one look.
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { heads } from "../data/photos";
import { initials, oppInfo } from "../lib/derive";

// Top of every inner page: small label, big title, optional line.
// id picks the photo behind the heading from photos.js (heads). No photo: the
// logo watermark shows instead.
export const PageHead = ({ id, kicker, title, sub, children }) => {
  const hit = id && heads[id] && heads[id].src ? heads[id] : null;
  return (
    <header className={`page-head${hit ? " has-photo" : ""}`}>
      {hit && <div className="page-photo" style={{ backgroundImage: `url(${hit.src})`, backgroundPosition: hit.pos || "50% 20%" }} aria-hidden="true" />}
      <div className="wrap">
        {kicker && <div className="kicker">{kicker}</div>}
        <h1 className="page-title">{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
        {children}
      </div>
    </header>
  );
};

// A block of a page with an optional heading. band = team color background.
export const Section = ({ title, kicker, band = false, narrow = false, className = "", children, id, aside }) => (
  <section id={id} className={`section${band ? " band" : ""}${className ? " " + className : ""}`}>
    <div className={`wrap${narrow ? " narrow" : ""}`}>
      {(kicker || title) && (
        <div className="sec-head">
          <div>
            {kicker && <div className="kicker" style={{ marginBottom: 6 }}>{kicker}</div>}
            {title && <h2 className="h2">{title}</h2>}
          </div>
          {aside}
        </div>
      )}
      {children}
    </div>
  </section>
);

// Row of big numbers. items = [{ n: "7", label: "League titles" }]
export const Stats = ({ items, className = "" }) => (
  <div className={`stats ${className}`}>
    {items.map((s) => <div className="stat" key={s.label}><b>{s.n}</b><span>{s.label}</span></div>)}
  </div>
);

// Honest empty state.
export const Empty = ({ title, children }) => (
  <div className="note">
    {title && <div className="h3" style={{ marginBottom: 4 }}>{title}</div>}
    {children}
  </div>
);

// Small plain "Sample" marker for anything made up to show a feature.
export const Sample = ({ children = "Sample" }) => <span className="sample">{children}</span>;
export const SampleLine = ({ children }) => <p className="sample-line"><Sample /> {children}</p>;

// Counts up once when the page opens. The real number is what React renders
// first, so it is right for screen readers, for visitors who prefer reduced
// motion and in a tab that is not on screen. The count only runs in a visible tab.
export const CountUp = ({ end, duration = 1100, suffix = "" }) => {
  const [n, setN] = useState(end);
  useEffect(() => {
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || document.visibilityState !== "visible" || end < 5) return undefined;
    let raf, t0;
    const from = Math.round(end * 0.6);
    const step = (t) => { t0 = t0 || t; const p = Math.min(1, (t - t0) / duration); const e = 1 - Math.pow(1 - p, 3); setN(Math.round(from + (end - from) * e)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    const done = setTimeout(() => setN(end), duration + 400);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); setN(end); };
  }, [end, duration]);
  return <span aria-label={end.toLocaleString() + suffix}>{n.toLocaleString()}{suffix}</span>;
};

// Logo plate for a team that has a logo file, monogram of its initials otherwise.
export const TeamMark = ({ name, size }) => {
  const info = oppInfo(name);
  const us = name === site.schoolShort || name === site.name;
  const logo = us ? site.logo : info.logo;
  return logo
    ? <span className={`mono ${us ? "us" : "plate"}${size === "lg" ? " lg" : ""}`}><img src={logo} alt="" loading="lazy" /></span>
    : <span className={`mono${size === "lg" ? " lg" : ""}`} aria-hidden="true">{initials(name)}</span>;
};

// A person's portrait, or a monogram of the initials when no real photo is on file.
export const Face = ({ p, size = "" }) => (p.photo
  ? <img className={`face ${size}`} src={p.photo} alt={p.name} loading="lazy" width="400" height="500" />
  : <span className={`mono face-mono ${size}`} aria-hidden="true">{initials(p.name, 2)}</span>);

// Credits for the freely licensed portraits (Wikimedia Commons).
export const PhotoCredits = ({ credits, note }) => (credits && credits.length ? (
  <div className="credits" id="credits">
    <h2 className="h2" style={{ marginBottom: 12 }}>Photo credits</h2>
    {note && <p className="small muted" style={{ marginBottom: 12, maxWidth: 760 }}>{note}</p>}
    <div className="rows">
      {credits.map((c) => (
        <a className="row" key={c.url} href={c.url} target="_blank" rel="noopener noreferrer">
          <div className="row-main"><div className="row-title">{c.person}</div><div className="row-meta">Photo by {c.author}, {c.license}, via Wikimedia Commons. Cropped.</div></div>
          <div className="row-end small-end">File page</div>
        </a>
      ))}
    </div>
  </div>
) : null);

// Filter buttons. options = [["all", "All"], ...]
export const Filter = ({ options, value, onChange, label }) => (
  <div className="filter" role="group" aria-label={label}>
    {options.map(([id, text]) => (
      <button key={id} type="button" className={value === id ? "on" : ""} aria-pressed={value === id} onClick={() => onChange(id)}><i>{text}</i></button>
    ))}
  </div>
);

// One championship banner. The biggest level hangs in white, the rest alternate
// between the two team colors.
export const Banner = ({ t, i, level, top, href }) => {
  const cls = `banner${top ? " top" : i % 2 ? " alt" : ""}`;
  const inner = <><small>{level.short}</small><b>{t.year}</b><i>Champions</i></>;
  return href ? <a className={cls} href={href}>{inner}</a> : <div className={cls}>{inner}</div>;
};

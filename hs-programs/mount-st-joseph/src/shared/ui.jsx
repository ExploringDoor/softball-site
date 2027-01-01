// Small pieces every page uses, so all pages share one look.
import { useEffect, useState } from "react";
import { site, grounds } from "../data/site";
import { heads, figures } from "../data/photos";
import { initials, oppInfo, outcome, scoreText, linkOn, pageOn, levelOf, levelRank, titleCounts } from "../lib/derive";
import { playerNow } from "../lib/players";
import { titlePhotos } from "../lib/photos";
import { lastSeasonId } from "../routes";
import { Figure, openPhotos } from "./photos";
import { whole, phrases, Prose } from "./text";

export { whole, phrases, Prose };

// The program's logo. On a paper ground the one made for light takes its place (site.logoPaper).
// This program has no logo file that may be used (site.logo is ""): nothing is drawn in its place, the
// name stands in type beside it. In a game row the team gets the same initials tile as an opponent without a logo.
export const Logo = ({ className = "", alt = "" }) => (!site.logo ? null : site.logoPaper
  ? <><img className={`${className} on-dark`} src={site.logo} alt={alt} /><img className={`${className} on-paper`} src={site.logoPaper} alt={alt} /></>
  : <img className={className || undefined} src={site.logo} alt={alt} />);

// Top of every inner page: small label, big title, optional line.
//   id   picks a photo that fills the side of the heading (photos.js, heads) or one whole photo
//        (photos.js, figures): beside the words on a desktop, under them on a phone. With both,
//        the whole one goes below the heading. No photo: the faint watermark shows instead.
//   bare leaves the whole photo out, for a page that shows the same file further down
const pictureFor = (map, id) => { const p = map[id] || (id && id === lastSeasonId ? map.lastseason : null); return p && p.src ? p : null; };
export const PageHead = ({ id, kicker, title, sub, children, bare = false }) => {
  const photo = pictureFor(heads, id), figure = bare ? null : pictureFor(figures, id);
  return (
    <>
      <header className={`page-head ${grounds.heads}${photo ? " has-photo" : figure ? " has-figure" : ""}`}>
        {photo && <div className="page-photo"><img src={photo.src} alt={photo.alt || ""} style={{ objectPosition: photo.pos }} /></div>}
        <div className="wrap">
          <div className="page-words">
            {kicker && <div className="kicker">{kicker}</div>}
            <h1 className="page-title">{whole(title)}</h1>
            {sub && <p className="page-sub">{whole(sub)}</p>}
            {children}
          </div>
          {figure && !photo && <Figure p={figure} tall={420} eager />}
        </div>
      </header>
      {figure && photo && <div className="page-figure"><div className="wrap"><Figure p={figure} tall={560} /></div></div>}
    </>
  );
};

// A block of a page with an optional heading.
//   className  a ground ("paper", "field", "band", "deep") and any class of your own
//   aside      something on the right of the heading. A <SmallLink> moves under the list on a phone
export const Section = ({ title, kicker, narrow = false, className = "", children, id, aside }) => {
  const head = !!(kicker || title);
  return (
    <section id={id} className={`section${className ? " " + className : ""}`}>
      <div className={`wrap${narrow ? " narrow" : ""}${head && aside ? " has-aside" : ""}`}>
        {head && (
          <div className="sec-head">
            <div>
              {kicker && <div className="kicker">{kicker}</div>}
              {title && <h2 className="h2">{whole(title)}</h2>}
            </div>
            {aside}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

// ─── Links that know which pages are on ──────────────────────
// A link to a page that is switched off turns into plain text.
export const Go = ({ to, children, ...rest }) => (to && linkOn(to) ? <a href={to} {...rest}>{children}</a> : <div {...rest}>{children}</div>);
// A row of buttons. items = [["Full schedule", "/schedule"], ...]. A button to a page
// that is switched off leaves itself out. The first is solid unless plain is set.
export const Buttons = ({ items, plain = false, small = false }) => {
  const on = items.filter((b) => b && b[0] && b[1] && linkOn(b[1]));
  return on.length > 0 && (
    <div className="btn-row">
      {on.map(([label, href], i) => <a key={href} className={`btn${plain || i ? " btn-line" : ""}${small ? " btn-sm" : ""}`} href={href} {...(/^\//.test(href) ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{label}</a>)}
    </div>
  );
};
export const SmallLink = ({ to, children }) => (linkOn(to) ? <a className="btn btn-line btn-sm" href={to}>{children}</a> : null);
// Where to go next, at the end of a page: one quiet list in two columns, the same everywhere.
export const More = ({ items }) => {
  const on = items.filter((x) => x && linkOn(x[1]));
  return on.length > 0 && <nav className="more" aria-label="More on this site"><div className="wrap">{on.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></nav>;
};
// A name. It links to the player page when that player is on this season's roster and
// the year or the class fits: a namesake from 1987 stays plain text.
export const PlayerName = ({ name, year, classOf }) => {
  const p = pageOn("roster") && playerNow(name, { year, classOf });
  return p ? <a href={p.path}>{name}</a> : <>{name}</>;
};

// ─── Numbers and results ─────────────────────────────────────
// Row of big numbers. items = [{ n: "7", label: "League titles" }]
//   compact  smaller, for long rows. Three across on a phone, two with "compact pairs"
// All numbers of a row print in one size, the largest the longest one ("1,024-555") fits in (--len).
export const letters = (n) => {
  const text = n && n.props ? n.props.end.toLocaleString() + (n.props.suffix || "") : String(n);
  return [...text].reduce((a, c) => a + (/[WM%]/.test(c) ? 1.5 : /[\w+]/.test(c) ? 1 : 0.5), 0);
};
export const Stats = ({ items, className = "" }) => {
  const list = items.filter((s) => s && s.n != null && s.n !== "");
  return list.length > 0 && (
    <div className={`stats ${className}`} style={{ "--n": Math.min(list.length, 6), "--len": Math.max(...list.map((s) => letters(s.n))) }}>
      <div>{list.map((s) => <div className="stat" key={s.label}><b>{s.n}</b><span>{s.label}</span></div>)}</div>
    </div>
  );
};
// Counts up once when the page opens. The real number is what React renders first, so
// it is right for screen readers, for visitors who prefer less motion and in a tab
// that is not on screen.
export const CountUp = ({ end, duration = 1100, suffix = "" }) => {
  const [n, setN] = useState(end);
  useEffect(() => {
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || document.visibilityState !== "visible" || end < 5) return undefined;
    let raf, t0;
    const from = Math.round(end * 0.6);
    const step = (t) => { t0 = t0 || t; const p = Math.min(1, (t - t0) / duration); setN(Math.round(from + (end - from) * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    const done = setTimeout(() => { cancelAnimationFrame(raf); setN(end); }, duration + 400); // a slow tab still ends on the real number
    return () => { cancelAnimationFrame(raf); clearTimeout(done); setN(end); };
  }, [end, duration]);
  return <span aria-label={end.toLocaleString() + suffix}>{n.toLocaleString()}{suffix}</span>;
};
// "W 61-55", "L 57-60", "T 50-50", or "Won" when nobody printed the score.
export const Result = ({ g }) => {
  const o = outcome(g), score = scoreText(g);
  if (!o) return null;
  const word = score ? o : { W: "Won", L: "Lost", T: "Tied" }[o];
  return <span className="outcome"><span className={{ W: "win", L: "loss", T: "tie" }[o]}>{word}</span>{score ? ` ${score}` : ""}</span>;
};

// ─── Words around the content ────────────────────────────────
// Honest empty state.
export const Empty = ({ title, children }) => <div className="note">{title && <div className="h3">{title}</div>}{children}</div>;
// Small plain "Sample" marker for anything made up to show a feature.
export const Sample = ({ children = "Sample" }) => <span className="sample">{children}</span>;
export const SampleLine = ({ children }) => <p className="sample-line"><Sample /> {children}</p>;
// Where something comes from. Nothing when there is nothing to say.
export const Source = ({ children }) => (children ? <p className="src">{whole(children)}</p> : null);

// A row that opens what is under it. open: open from the start.
export const Fold = ({ title, meta, end, open = false, children }) => {
  const [on, setOn] = useState(open);
  return (
    <div className={`fold${on ? " open" : ""}`}>
      <button type="button" className="row" aria-expanded={on} onClick={() => setOn(!on)}>
        <span className="row-main"><span className="row-title">{title}</span>{meta && <span className="row-meta">{whole(meta)}</span>}</span>
        {end && <span className="row-end">{end}</span>}
      </button>
      {on && <div className="fold-in">{children}</div>}
    </div>
  );
};
// Titles as numbers and years, one line for each kind, the biggest first.
export const Levels = ({ titles }) => (
  <div className="rows levels">
    {titleCounts().map((c) => ({ c, list: titles.filter((t) => t.level === c.key) })).filter((x) => x.list.length).map(({ c, list }) => (
      <div className="level" key={c.key}><span className="level-n">{list.length}</span><div><h3 className="h3">{list.length === 1 ? c.one : c.plural}</h3><p className="level-years">{list.map((t) => <span key={t.key}>{t.year}</span>)}</p></div></div>
    ))}
  </div>
);

// ─── Controls ────────────────────────────────────────────────
// Filter buttons. options = [["all", "All"], ...]
export const Filter = ({ options, value, onChange, label }) => (
  <div className="filter" role="group" aria-label={label}>
    {options.map(([id, text]) => (
      <button key={id} type="button" className={value === id ? "on" : ""} aria-pressed={value === id} onClick={() => onChange(id)}><i>{text}</i></button>
    ))}
  </div>
);
export const Pick = ({ label, value, onChange, options, className = "" }) => (
  <label className={`pick ${className}`}><span>{label}</span><select value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}</select></label>
);
export const Search = ({ value, onChange, label, hint = label, wide = false }) => (
  <input className={`input search${wide ? " wide" : ""}`} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={hint} aria-label={label} />
);

// A form field with its label. bad: a short line that says what is missing.
export const Fld = ({ label, bad, children }) => <label className={`fld${bad ? " bad" : ""}`}><span>{label}</span>{children}{bad && <small>{bad}</small>}</label>;
// After a form was sent with gaps: the first marked field comes into view, ready to type in.
export const toFirstBad = (form) => setTimeout(() => {
  const el = form.querySelector(".fld.bad :is(input, select, textarea)");
  if (el) { el.scrollIntoView({ block: "center" }); el.focus({ preventScroll: true }); }
}, 0);

// ─── Marks ───────────────────────────────────────────────────
// A team's logo on a white plate, or a quiet tile with its initials (class "bare": it steps
// aside on a phone, where the name needs the room).
export const TeamMark = ({ name, size }) => {
  const us = name === site.schoolShort || name === site.name, big = size === "lg" ? " lg" : "";
  if (us) return site.logo ? <span className={`mono us${big}`}><Logo /></span> : <span className={`mono bare ours${big}`} aria-hidden="true">{initials(name)}</span>;
  const logo = oppInfo(name).logo;
  return logo
    ? <span className={`mono plate${big}`}><img src={logo} alt="" loading="lazy" /></span>
    : <span className={`mono bare${big}`} aria-hidden="true">{initials(name)}</span>;
};
// One championship banner. Its color is the kind of title: the biggest in the team color with a
// broad edge in the second color (k1), the next in the team color (k2), the rest an outline (k3).
// One with photos opens them on the spot and carries a small picture frame.
export const Banner = ({ t }) => {
  const level = levelOf(t.level), photos = titlePhotos(t), cls = `banner k${Math.min(3, levelRank(t) + 1)}`;
  const face = <span className="banner-in"><small>{level.short}</small><b>{t.year}</b><i>{level.word || "Champions"}</i></span>;
  return photos.length
    ? <button type="button" className={cls} onClick={() => openPhotos(photos)} aria-label={`${t.year} ${level.label}, photos`}>{face}</button>
    : <div className={cls}>{face}</div>;
};
// Banners hanging from one rail, as many side by side as leave the fewest empty places in the
// last row.   large    twice the size, for the biggest title
//             preview  a phone shows the newest twelve only
const across = (n, from, to) => { let best = to; const free = (c) => (c - (n % c)) % c; for (let c = to; c >= from; c--) if (free(c) < free(best)) best = c; return best; };
export const Banners = ({ list, large = false, preview = false }) => (
  <div className={`banners${large ? " large" : ""}${preview ? " preview" : ""}`} style={{ "--wide": across(list.length, 6, 8), "--phone": across(preview ? Math.min(12, list.length) : list.length, 3, 4) }}>{list.map((t) => <Banner key={t.key} t={t} />)}</div>
);
export const BannerHint = ({ list }) => (list.some((t) => titlePhotos(t).length) ? <p className="src">A banner with a small picture frame opens the photos of that title.</p> : null);
// A bar that fills to p (0 to 1).
export const Bar = ({ p }) => <div className="bar" aria-hidden="true"><i style={{ "--p": Math.max(0, Math.min(1, p)) }} /></div>;

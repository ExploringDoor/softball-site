// News: short posts, newest first. The first one is open, the rest open on a tap.
import { useState } from "react";
import { site } from "../data/site";
import { news } from "../data/news";
import { PageHead, Section, Empty } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

export default function NewsPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHead id="news" kicker={site.season} title="News" sub={`Recaps and program news from ${site.name} basketball.`} />
      <Section narrow>
        {news.length === 0 ? <Empty title="News posts here">Game recaps and program news will be posted through the season.</Empty> : (
          <div className="rows">
            {news.map((n, i) => (
              <article className="post" key={n.date + n.title}>
                <button type="button" className="post-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className="row-date"><span>{fmtDay(n.date, { month: "short" })}</span><b>{fmtDay(n.date, { day: "numeric" })}</b></span>
                  <span className="row-main"><span className="row-title" style={{ display: "block" }}>{n.title}</span>{n.tag && <span className="row-meta" style={{ display: "block" }}>{n.tag}, {fmtDay(n.date)}</span>}</span>
                  <span className="row-end small-end">{open === i ? "Close" : "Read"}</span>
                </button>
                {open === i && <div className="post-body prose">{n.body.map((p) => <p key={p}>{p}</p>)}</div>}
              </article>
            ))}
          </div>
        )}
        <div className="btn-row">
          {pageOn("press") && <a className="btn btn-line" href="/press">In the press</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}
        </div>
      </Section>
    </>
  );
}

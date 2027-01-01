// News: short posts, newest first. The first one is open, the rest open on a tap.
import { useState } from "react";
import { sportWords } from "../lib/format";
import { site } from "../data/site";
import { news } from "../data/news";
import { PageHead, Section, Empty, More, Prose, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { fmtDay } from "../lib/derive";

export default function NewsPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHead id="news" kicker={site.season} title="News" sub={`Recaps and program news from ${site.name} ${sportWords}.`} />
      <Section narrow>
        {news.length === 0 ? <Empty title="News posts here">Game recaps and program news will be posted through the season.</Empty> : (
          <div className="rows">
            {news.map((n, i) => (
              <article className="post" key={n.date + n.title}>
                <button type="button" className="row" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className="row-date"><b>{fmtDay(n.date, { day: "numeric" })}</b><span>{fmtDay(n.date, { month: "short" })}</span></span>
                  <span className="row-main"><span className="row-title">{whole(n.title)}</span><span className="row-meta">{[n.tag, fmtDay(n.date)].filter(Boolean).join(", ")}</span></span>
                  <span className="row-end small">{open === i ? "Close" : "Read"}</span>
                </button>
                {open === i && <Prose className="post-body" text={n.body}>{n.photo && n.photo.src && <Figure p={n.photo} tall={460} />}</Prose>}
              </article>
            ))}
          </div>
        )}
      </Section>
      <More items={[["In the press", "/press"], ["Schedule", "/schedule"], ["Photos", "/photos"], ["Game alerts", "/alerts"]]} />
    </>
  );
}

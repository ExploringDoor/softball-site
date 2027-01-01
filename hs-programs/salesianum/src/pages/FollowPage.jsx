// Follow: the program's own accounts, as plain links.
import { site } from "../data/site";
import { PageHead, Section, Empty, Source, More } from "../shared/ui";
import { fill } from "../lib/derive";

export default function FollowPage() {
  const list = (site.social || []).filter((s) => s && s.url);
  return (
    <>
      <PageHead id="follow" kicker={site.followKicker || "Social"} title={fill("Follow the {mascot}")} sub={site.followLine || "Scores, photos and news from the program's own accounts."} />
      <Section narrow>
        {list.length === 0 ? <Empty title="Accounts are listed here">The program's social accounts will be linked on this page.</Empty> : (
          <div className="rows">
            {list.map((s) => (
              <a className="row" key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                <div className="row-main"><div className="row-title">{s.label}</div><div className="row-meta">{s.handle}</div></div>
              </a>
            ))}
          </div>
        )}
        {list.length > 0 && <Source>These links open other sites.</Source>}
      </Section>
      <More items={[["Get game alerts", "/alerts"], ["Photos", "/photos"], ["In the press", "/press"], ["News", "/news"]]} />
    </>
  );
}

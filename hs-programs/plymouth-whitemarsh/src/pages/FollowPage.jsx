// Follow: the program's own accounts, as plain links.
import { site } from "../data/site";
import { PageHead, Section, Empty } from "../shared/ui";
import { fill, pageOn } from "../lib/derive";

export default function FollowPage() {
  const list = (site.social || []).filter((s) => s && s.url);
  return (
    <>
      <PageHead id="follow" kicker="Social" title={fill("Follow the {mascot}")} sub="Scores, photos and news from the program's own accounts." />
      <Section narrow>
        {list.length === 0 ? <Empty title="Accounts are listed here">The program's social accounts will be linked on this page.</Empty> : (
          <div className="rows">
            {list.map((s) => (
              <a className="row" key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                <div className="row-main"><div className="row-title">{s.label}</div><div className="row-meta">{s.handle}</div></div>
                <div className="row-end small-end">Open</div>
              </a>
            ))}
          </div>
        )}
        {(site.links || []).length > 0 && (
          <div className="rows" style={{ marginTop: 26 }}>
            {site.links.map((s) => (
              <a className="row" key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                <div className="row-main"><div className="row-title">{s.label}</div><div className="row-meta">{s.note}</div></div>
                <div className="row-end small-end">Open</div>
              </a>
            ))}
          </div>
        )}
        {list.length > 0 && <p className="small muted" style={{ marginTop: 12 }}>These links open other sites.</p>}
        <div className="btn-row">{pageOn("alerts") && <a className="btn" href="/alerts">Get game alerts</a>}{pageOn("photos") && <a className="btn btn-line" href="/photos">Photos</a>}</div>
      </Section>
    </>
  );
}

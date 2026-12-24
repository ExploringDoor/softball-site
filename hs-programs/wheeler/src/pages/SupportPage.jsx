// Support and boosters: a short numbered list of ways to help.
import { site } from "../data/site";
import { supportWays, supportLinks } from "../data/sponsors";
import { PageHead, Section, Empty } from "../shared/ui";
import { fill, pageOn } from "../lib/derive";

export default function SupportPage() {
  return (
    <>
      <PageHead id="support" kicker="Boosters" title={fill("Support the {mascot}")} sub={"How families, alumni and local businesses back " + site.name + " basketball."} />
      <Section>
        {supportWays.length === 0 ? <Empty title="Ways to help post here">The booster club's information will be listed here.</Empty> : (
          <div className="lines">
            {supportWays.map((w) => <div className="line static" key={w.title}><div><b>{w.title}</b><span>{w.text}</span></div></div>)}
          </div>
        )}
        {supportLinks && supportLinks.length > 0 && (
          <div className="rows" style={{ marginTop: 26 }}>
            {supportLinks.map((l) => <a className="row" key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"><div className="row-main"><div className="row-title">{l.label}</div></div><div className="row-end small-end">Open</div></a>)}
          </div>
        )}
        {supportLinks && supportLinks.length > 0 && <p className="small muted" style={{ marginTop: 10 }}>These links open other sites.</p>}
        <div className="btn-row">
          {pageOn("sponsors") && <a className="btn" href="/sponsors">Sponsors</a>}
          {pageOn("contact") && <a className="btn btn-line" href="/contact">Get in touch</a>}
          {pageOn("store") && <a className="btn btn-line" href="/store">Team store</a>}
        </div>
      </Section>
    </>
  );
}

// Sponsors: the real list (often empty on a sample site) and sample levels.
import { site } from "../data/site";
import { sponsors, sponsorLevels } from "../data/sponsors";
import { PageHead, Section, Empty, Sample } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function SponsorsPage() {
  return (
    <>
      <PageHead id="sponsors" kicker={"Back the " + site.mascot} title="Sponsors" sub={"The businesses and families behind " + site.name + " basketball."} />
      <Section title="This season's sponsors">
        {sponsors.length === 0 ? <Empty title="Sponsors are listed here">Every sponsor gets a line on this page with a link to its own site.</Empty> : (
          <div className="rows">
            {sponsors.map((s) => {
              const Tag = s.url ? "a" : "div";
              const link = s.url ? { href: s.url, target: "_blank", rel: "noopener noreferrer" } : {};
              return <Tag className="row" key={s.name} {...link}>{s.logo && <span className="mono plate lg"><img src={s.logo} alt="" /></span>}<div className="row-main"><div className="row-title">{s.name}</div></div>{s.level && <div className="row-end small-end">{s.level}</div>}</Tag>;
            })}
          </div>
        )}
      </Section>
      {sponsorLevels.length > 0 && (
        <Section title={<>Ways to sponsor <Sample /></>}>
          <div className="rows">
            {sponsorLevels.map((l) => (
              <div className="row" key={l.name} style={{ alignItems: "flex-start" }}>
                <div className="row-main"><div className="row-title">{l.name}</div><ul className="plain">{l.gets.map((g) => <li key={g}>{g}</li>)}</ul></div>
                <div className="row-end">{l.price}</div>
              </div>
            ))}
          </div>
          <p className="sample-line"><Sample /> These levels and prices are made up to show the page. The program sets its own.</p>
          <div className="btn-row">{pageOn("contact") && <a className="btn" href="/contact">Ask about sponsoring</a>}{pageOn("support") && <a className="btn btn-line" href="/support">Other ways to help</a>}</div>
        </Section>
      )}
    </>
  );
}

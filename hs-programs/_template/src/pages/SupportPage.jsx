// Support and boosters: a short numbered list of ways to help.
import { site } from "../data/site";
import { supportWays } from "../data/sponsors";
import { PageHead, Section, Empty } from "../shared/ui";
import { fill, pageOn } from "../lib/derive";

export default function SupportPage() {
  return (
    <>
      <PageHead id="support" kicker="Boosters" title={fill("Support the {mascot}")} sub={"It takes a town to run a program. Here is how to help " + site.name + " basketball."} />
      <Section>
        {supportWays.length === 0 ? <Empty title="Ways to help post here">The booster club's information will be listed here.</Empty> : (
          <div className="lines">
            {supportWays.map((w) => <div className="line static" key={w.title}><div><b>{w.title}</b><span>{w.text}</span></div></div>)}
          </div>
        )}
        <div className="btn-row">
          {pageOn("sponsors") && <a className="btn" href="/sponsors">Sponsors</a>}
          {pageOn("contact") && <a className="btn btn-line" href="/contact">Get in touch</a>}
          {pageOn("store") && <a className="btn btn-line" href="/store">Team store</a>}
        </div>
      </Section>
    </>
  );
}

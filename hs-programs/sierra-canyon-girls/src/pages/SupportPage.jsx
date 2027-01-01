// Support and boosters: a short list of ways to help. Each one leads to the page that does it.
import { site } from "../data/site";
import { sportWords } from "../lib/format";
import { supportWays } from "../data/sponsors";
import { PageHead, Section, Empty, Go, More } from "../shared/ui";
import { fill } from "../lib/derive";

export default function SupportPage() {
  return (
    <>
      <PageHead id="support" kicker="Support" title={fill("Support the {mascot}")} sub={`Here is how to help ${site.name} ${sportWords}.`} />
      <Section>
        {supportWays.length === 0 ? <Empty title="Ways to help post here">Ways to help the program will be listed here.</Empty> : (
          <div className="lines">{supportWays.map((w) => <Go to={w.to || "/contact"} className="line" key={w.title}><h2 className="h2">{w.title}</h2><p>{w.text}</p></Go>)}</div>
        )}
      </Section>
      <More items={[["Sponsors", "/sponsors"], ["Team store", "/store"], ["Camps and clinics", "/camps"], ["Contact", "/contact"]]} />
    </>
  );
}

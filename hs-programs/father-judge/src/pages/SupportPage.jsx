// The booster club page: the real Bill Fox, Jr. 6th Man Club, from its own page on
// the Friends of Father Judge site. Joining happens there, not here.
import { site } from "../data/site";
import { supportWays, booster } from "../data/sponsors";
import { PageHead, Section } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function SupportPage() {
  return (
    <>
      <PageHead id="support" kicker="Boosters" title="6th Man Club" sub={`The ${booster.name} is the booster club of ${site.name} basketball.`} />
      <Section>
        <div className="club">
          <div className="club-logo"><img src={booster.logo} alt={`${booster.name} logo`} width="550" height="542" /></div>
          <div>
            <div className="kicker">{booster.parent}</div>
            <h2 className="h2" style={{ marginTop: 8 }}>{booster.name}</h2>
            <p className="lede" style={{ marginTop: 12, maxWidth: 640 }}>{booster.about}</p>
            <div className="club-price"><b>{booster.price}</b><span>{booster.per}</span></div>
            <ul className="plain" style={{ marginTop: 10 }}>{booster.gets.map((g) => <li key={g}>{g}</li>)}</ul>
            <div className="btn-row">
              <a className="btn" href={booster.joinUrl} target="_blank" rel="noopener noreferrer">Become a member</a>
              {pageOn("contact") && <a className="btn btn-line" href="/contact">Ask a question</a>}
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Membership and gifts are handled on the Friends of Father Judge site. The button opens it.</p>
          </div>
        </div>
      </Section>
      <Section title="The club board">
        <div className="rows">
          {booster.board.map((b) => <div className="row" key={b.name}><div className="row-main"><div className="row-title">{b.name}</div></div><div className="row-end small-end">{b.role}</div></div>)}
        </div>
        <p className="small muted" style={{ marginTop: 12 }}>Board as listed on the club's page, December 2026.</p>
      </Section>
      <Section title="Ways to help">
        <div className="lines">
          {supportWays.map((w) => <div className="line static" key={w.title}><div><b>{w.title}</b><span>{w.text}</span></div></div>)}
        </div>
        <p className="note">{booster.honor}</p>
        <div className="btn-row">
          {pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}
          {pageOn("store") && <a className="btn btn-line" href="/store">Team store</a>}
          {pageOn("schedule") && <a className="btn btn-line" href="/schedule">Home games</a>}
        </div>
      </Section>
    </>
  );
}

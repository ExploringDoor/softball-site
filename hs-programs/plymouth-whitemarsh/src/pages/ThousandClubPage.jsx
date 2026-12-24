// 1,000 point club: ranked rows with a bar scaled to the leader.
import { site } from "../data/site";
import { thousand, thousandComplete } from "../data/records";
import { PageHead, Section, Stats, Empty } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function ThousandClubPage() {
  const ranked = thousand.filter((p) => Number.isFinite(p.points)).sort((a, b) => b.points - a.points);
  const unranked = thousand.filter((p) => !Number.isFinite(p.points));
  const top = ranked[0];
  return (
    <>
      <PageHead id="thousand" kicker="History" title="1,000 Point Club" sub={`Every ${site.mascotOne || "player"} who scored 1,000 points in a ${site.schoolShort} uniform.`} />
      <Section>
        {thousand.length === 0 ? <Empty title="The club posts here">Members are added as each total is confirmed against a source.</Empty> : (
          <>
            <Stats className="two" items={[...(thousandComplete ? [{ n: String(thousand.length), label: "Members" }] : []), ...(top ? [{ n: top.points.toLocaleString(), label: `Most, ${top.name}` }, { n: "2026", label: "Year the record fell" }] : [])]} />
            {!thousandComplete && <p className="note" style={{ marginTop: 18 }}>This list is not complete. These are the members a published source names; more Colonials have reached 1,000 points, and each one is added when a source confirms the name.</p>}
            <div className="rows" style={{ marginTop: 28 }}>
              {ranked.map((p, i) => (
                <div className="row club" key={p.name}>
                  <div className="club-rank">{i + 1}</div>
                  <div className="row-main">
                    <div className="row-title">{p.name}</div>
                    <div className="row-meta">Class of {p.classOf}{p.note ? `. ${p.note}` : ""}</div>
                    <div className="club-bar"><i style={{ transform: `scaleX(${(p.points / top.points).toFixed(3)})` }} /></div>
                  </div>
                  <div className="row-end">{p.points.toLocaleString()}</div>
                </div>
              ))}
              {unranked.map((p) => (
                <div className="row club" key={p.name}>
                  <div className="club-rank" />
                  <div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">Class of {p.classOf}{p.note ? `. ${p.note}` : ""}</div></div>
                  <div className="row-end small-end">1,000+</div>
                </div>
              ))}
            </div>
          </>
        )}
        <div className="btn-row">{pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}{pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}</div>
      </Section>
    </>
  );
}

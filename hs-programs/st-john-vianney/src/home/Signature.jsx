// THE ONE STORY SECTION: eight Tournament of Champions titles, the last one ever played among them,
// told plainly with the banner years, the finals and a small table of the six teams that won all
// four titles in one season. Every fact is read from titles.js.
import { Section, Banners, SmallLink, whole } from "../shared/ui";
import { titlesOf, allTitles } from "../lib/derive";

const KINDS = [["shore", "Shore"], ["south", "South"], ["state", "State"], ["toc", "Tournament of Champions"]];

export default function Signature({ className = "field", home = true }) {
  const toc = titlesOf("toc");
  if (!toc.length) return null;
  const last = toc[toc.length - 1];
  const has = (year, level) => allTitles.some((t) => t.year === year && t.level === level);
  const sweep = toc.filter((t) => KINDS.every(([k]) => has(t.year, k)));
  return (
    <Section className={`${className} story`} kicker="Tournament of Champions, 1989 to 2022" title={`${toc.length} times the champion of all New Jersey`} aside={home ? <SmallLink to="/championships">Championships</SmallLink> : null}>
      <p className="lede story-lede">{whole(`From 1989 to 2022 the state's group champions played one more tournament for a single title. St. John Vianney won it ${toc.length} times, more than any other girls program. It also won the last one: ${last.score} over ${last.opponent} on March 20, ${last.year}. New Jersey has not played the tournament since.`)}</p>
      <Banners list={toc} />
      <div className="story-cols">
        <div>
          <h3 className="h3">The finals</h3>
          <div className="tbl-wrap">
            <table className="tbl story-tbl">
              <thead><tr><th>Year</th><th>Final</th><th className="num">Record</th><th>Coach</th></tr></thead>
              <tbody>
                {toc.map((t) => (
                  <tr key={t.key}>
                    <td className="strong">{t.year}</td>
                    <td>{t.score} over {t.opponent}</td>
                    <td className="num">{t.record || <span className="none">n/a</span>}</td>
                    <td>{t.coach || <span className="none">n/a</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h3 className="h3">{sweep.length} teams won all four</h3>
          <p className="story-note">Shore Conference Tournament, South sectional, state and Tournament of Champions titles in one season.</p>
          <div className="tbl-wrap">
            <table className="tbl story-tbl crowns">
              <thead><tr><th>Year</th>{KINDS.map(([k, label]) => <th key={k}>{label === "Tournament of Champions" ? "TOC" : label}</th>)}</tr></thead>
              <tbody>
                {toc.map((t) => (
                  <tr key={t.key} className={sweep.includes(t) ? "all" : undefined}>
                    <td className="strong">{t.year}</td>
                    {KINDS.map(([k, label]) => <td key={k}>{has(t.year, k) ? <span className="won" aria-label={`${label} champions`}>Won</span> : <span className="none" aria-label={`No ${label} title`}>No</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Section>
  );
}

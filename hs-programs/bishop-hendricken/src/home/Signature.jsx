// THE COACHING TREE: the one section only this program has. Two names on the building, and the
// players who left it to run benches in the NBA. Told plainly: names, years, one line each.
// Facts in src/data/tree.js. Faces come from alumni.js when a picture of that person may be used.
import { roots, branches, treeIntro, treeNote } from "../data/tree";
import { Section, Buttons } from "../shared/ui";

export default function Signature({ className = "field", title = "The coaching tree", kicker = "Two names on one floor", more = true }) {
  if (!roots.length) return null;
  return (
    <Section className={`tree ${className}`} title={title} kicker={kicker}>
      <p className="lede tree-intro">{treeIntro}</p>
      <div className="tree-roots">
        {roots.map((r) => (
          <div className="tree-root" key={r.name}>
            <div className="tree-n"><b>{r.big}</b><span>{r.bigLabel}</span></div>
            <div>
              <h3 className="h3">{r.name}</h3>
              <p className="label">{r.role}</p>
              <ul>{r.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <ol className="tree-branches">
        {branches.map((b) => (
          <li key={b.name}>
            <span className="tree-year">{b.year}</span>
            <div>
              <h3 className="h3">{b.name}</h3>
              <p className="tree-what"><b>{b.what}</b>, {b.where}</p>
              <p className="tree-tie">{b.tie}. {b.now}.</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="src">{treeNote}</p>
      {more && <Buttons plain small items={[["Coach Gomes", "/coach"], ["Pros and coaches", "/nextlevel"]]} />}
    </Section>
  );
}

// Last season's leaders among the players on this season's list: points, rebounds and assists only.
// The same arithmetic as StatLeaders in blocks.jsx (lib/players.js), with the small categories left out.
import { Section, Source } from "../shared/ui";
import { statLeaders } from "../lib/players";
import { pageOn } from "../lib/derive";

const KEEP = ["ppg", "rpg", "apg"];

export default function Returning({ className }) {
  const s = pageOn("roster") ? statLeaders(3) : null, groups = s ? s.groups.filter((g) => KEEP.includes(g.key)) : [];
  if (!groups.length) return null;
  return (
    <Section title={s.current ? "Stat leaders" : `Back from ${s.season}`} className={className} aside={<span className="label">Per game, {s.season}</span>}>
      <div className="leaders">
        {groups.map((g) => (
          <div key={g.key}>
            <h3 className="h3">{g.label}</h3>
            {g.rows.map(({ player: p, value }) => <a className="leader" href={p.path} key={p.slug}><b>{p.name}</b><em>{value.toFixed(1)}</em></a>)}
          </div>
        ))}
      </div>
      <Source>{s.source}. Tap a name for every published line and game.</Source>
    </Section>
  );
}

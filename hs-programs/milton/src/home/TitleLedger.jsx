// The titles on the home page, as a ledger: the three state championship banners large, then
// every final, the semifinal years, the region championships a source names and the Beach Ball
// Classic, each by year. Region championships are listed and never counted (see titles.js).
import { postseason } from "../data/playoffs";
import { Section, Banners, SmallLink, Go, whole } from "../shared/ui";
import { titlesOf, outcome, fmtDay } from "../lib/derive";

const years = (list) => [...new Set(list.map((x) => x.year))].sort((a, b) => a - b);

export default function TitleLedger({ className = "paper", kicker, title }) {
  const state = titlesOf("state");
  if (!state.length) return null;
  const finals = postseason.filter((g) => g.final).sort((a, b) => a.year - b.year);
  const semis = years(postseason.filter((g) => /^(Semifinal|Final)$/.test(g.round)));
  const region = years(titlesOf("region")), classic = years(titlesOf("tournament"));
  const row = (label, list, note) => list.length > 0 && (
    <div className="ledger-row"><h3 className="label">{label}</h3><p className="level-years">{list.map((y) => <span key={y}>{y}</span>)}</p>{note && <small>{note}</small>}</div>
  );
  return (
    <Section kicker={kicker} title={title ?? `${state.length} state championships`} className={`ledger ${className}`} aside={<SmallLink to="/championships">Championships</SmallLink>}>
      <Banners list={state} large />
      <div className="ledger-finals">
        {finals.map((g) => (
          <Go to={`/season-${g.season}`} className="ledger-final" key={g.year}>
            <b>{g.year}</b>
            <span className={outcome(g) === "W" ? "win" : "loss"}>{outcome(g) === "W" ? "Won" : "Lost"} {g.us}-{g.them}</span>
            <span>{whole(`${g.cls} final vs ${g.opp}`)}</span>
            <small>{whole(`${g.place}, ${fmtDay(g.date)}`)}</small>
          </Go>
        ))}
      </div>
      <div className="ledger-rows">
        {row(`State finals: ${finals.length}`, years(finals))}
        {row(`State semifinals: ${semis.length}`, semis)}
        {row("Region championships", region, "The years a published source names")}
        {row("Beach Ball Classic championships", classic, "Myrtle Beach, S.C.")}
      </div>
    </Section>
  );
}

// The holiday invitational: every final the Bengals have played in Greensboro's December tournament, with the
// score and the MVP. These are tournament wins. They are never added into a count of championships.
import { useState } from "react";
import { site } from "../data/site";
import { invitational as inv } from "../data/invitational";
import { PageHead, Section, Stats, Filter, Source, Result, TeamMark, More } from "../shared/ui";
import { Figure } from "../shared/photos";
import { figures } from "../data/photos";
import { plural, pageOn } from "../lib/derive";

export default function InvitationalPage() {
  const [show, setShow] = useState("all");
  const [all, setAll] = useState(false);
  const finals = inv.finals, wins = finals.filter((g) => g.us > g.them);
  const list = finals.filter((g) => show === "all" || (show === "W") === (g.us > g.them));
  const shown = all || show !== "all" ? list : list.slice(0, 12);
  const mvps = wins.filter((g) => g.mvp);
  const venue = figures.invitationalVenue;
  return (
    <>
      <PageHead id="invitational" kicker="History" title="The Invitational" sub={`The ${site.mascot} in Greensboro's holiday tournament: the Little Four, the HAECO Invitational and now the AAR Invitational.`} />
      <Section>
        <Stats items={[
          { n: wins.length, label: "Tournament wins" },
          { n: finals.length, label: "Finals played" },
          ...inv.facts.slice(0, 2).map((f) => ({ n: f.value, label: f.label.replace(/^./, (c) => c.toUpperCase()) })),
        ]} />
        <Source>{inv.countNote}</Source>
        <p className="lede" style={{ marginTop: 26, maxWidth: 820 }}>{inv.intro}</p>
        <ul className="plain" style={{ marginTop: 18 }}>{inv.facts.map((f) => <li key={f.label}><b>{f.value}</b> {f.label}. {f.note}.</li>)}</ul>
      </Section>
      {venue && <Section className="deep"><Figure p={venue} tall={520} /></Section>}
      <Section title="Every final">
        <div className="tools">
          <Filter options={[["all", "All"], ["W", "Won"], ["L", "Lost"]]} value={show} onChange={(v) => { setShow(v); setAll(false); }} label="Finals" />
          <span className="label tools-count">{plural(list.length, "final")}</span>
        </div>
        <div className="rows two">
          {shown.map((g) => (
            <div className="row" key={g.year}>
              <div className="rec-val small">{g.year}</div>
              <TeamMark name={g.opp} />
              <div className="row-main">
                <div className="row-title">vs {g.opp}</div>
                <div className="row-meta">{g.name}{g.mvp ? `. MVP ${g.mvp}` : ""}{g.per ? `. ${g.per}` : ""}</div>
              </div>
              <div className="row-end"><Result g={g} /></div>
            </div>
          ))}
        </div>
        {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "final")}</button></div>}
        <Source>{`Scores are ${site.schoolShort} first. ${inv.source}`}</Source>
      </Section>
      <Section title="Bengals named MVP" className="field">
        <div className="mvp-list">
          {mvps.map((g) => <div key={g.year}><b>{g.year}</b><span>{g.mvp}</span></div>)}
        </div>
        <Source>{inv.mvpNote}</Source>
        {inv.allTournament.length > 0 && (
          <>
            <h3 className="h3" style={{ marginTop: 30 }}>All-tournament team</h3>
            <ul className="plain">{inv.allTournament.map((a) => <li key={a.year}><b>{a.year}</b> {a.names.join(", ")}{a.note ? `, ${a.note}` : ""}</li>)}</ul>
            <p className="src">Only the years a page opened for this site names. Most years are still missing.</p>
          </>
        )}
      </Section>
      <More items={[["Championships", "/championships"], ["Every season", "/seasons"], pageOn("rivalry") && ["Head to head", "/rivalry"], ["Record book", "/records"]].filter(Boolean)} />
    </>
  );
}

// The head coach. The big number is the last total a source PRINTS (headCoach.printed), with who printed it
// and the day it stands at. One sentence adds the finals on the schedule since then (lib/program.js). Below:
// the all time list as the sources print it, the titles, the school's totals by decade, every printed total,
// the story in dates, the milestone wins, the honors and each season with a record.
import { useState } from "react";
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { invitational } from "../data/invitational";
import { PageHead, Section, Stats, Levels, More, Source, Prose, whole } from "../shared/ui";
import { AllTimeList } from "../home/Signature";
import { coachHere, seasonRecord, seasonsInOrder, allTitles, isBanner, recText, pageOn, lastName, sportWords } from "../lib/derive";
import { coachCount, sinceSentence } from "../lib/program";

// A long list opens short: the first rows and one button for the rest.
function useShort(list, first) {
  const [all, setAll] = useState(false);
  const shown = all || list.length <= first + 2 ? list : list.slice(0, first);
  const more = (word) => shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {list.length} {word}</button></div>;
  return [shown, more];
}

export default function CoachPage() {
  const here = coachHere(), cur = seasonRecord(), n = coachCount();
  const known = seasonsInOrder.filter((s) => s.coach === c.name && Number.isFinite(s.w));
  const won = allTitles.filter((t) => t.coach === c.name && isBanner(t));
  const state = won.filter((t) => t.level === "state").length, conf = won.filter((t) => t.level === "conference").length;
  const inv = invitational.finals.filter((g) => g.us > g.them).length;
  const list = (k) => c[k] || [];
  // Newest first, so the short lists open with this season.
  const [dates, moreDates] = useShort([...list("timeline")].reverse(), 7);
  const [marks, moreMarks] = useShort([...list("milestones")].reverse(), 6);
  const [honors, moreHonors] = useShort(list("honors"), 8);
  const [years, moreYears] = useShort([...known].reverse(), 9);
  return (
    <>
      <PageHead id="coach" kicker={c.title} title={c.name} sub={`Head coach of ${site.name} ${sportWords} since ${c.since}.`} />
      <Section>
        <Stats className="compact pairs" items={[
          { n: n.printed.w.toLocaleString(), label: `Career wins through ${n.printedDay}, per ${n.printed.by}` },
          { n: here.seasons, label: `Seasons with the ${site.mascot}` },
          state > 0 && { n: state, label: "State championships" },
          conf > 0 && { n: conf, label: "Conference championships" },
        ]} />
        <div className="coach-grid">
          <div className="coach-count">
            <p className="cw-asof">{recText(n.printed)} through {n.printedDay}, as {n.printed.by} printed it {n.printed.where}. Every one of those wins has come at {site.schoolShort}.</p>
            <p className="cw-since">{sinceSentence()}</p>
          </div>
          <div className="coach-list">
            <h2 className="h3">Fourth all time among boys basketball coaches, as of {c.allTime.asOf}</h2>
            <AllTimeList />
          </div>
          <div className="coach-bio">
            <Prose className="lead-in" text={list("bio")} />
            {list("quotes").map((q) => <blockquote className="coach-quote" key={q.text}><p>{q.text}</p><cite>{c.name}. {q.when}.</cite></blockquote>)}
          </div>
        </div>
      </Section>
      {won.length > 0 && (
        <Section title="Championships here" className="coach-titles">
          <Levels titles={won} />
          <Source>{`Not counted with those: ${inv} wins in Greensboro's December holiday invitational, which are tournament wins. They have a page of their own.`}</Source>
        </Section>
      )}
      <Section title="The record, as it has been printed" className="deep">
        <div className="cols-even">
          <div>
            <h3 className="h3 list-head">By decade</h3>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Decade</th><th className="num">Seasons</th><th className="num">Record</th></tr></thead>
                <tbody>{list("byDecade").map((d) => <tr key={d.decade}><td className="strong">{d.decade}</td><td className="num">{d.seasons}</td><td className="num strong">{d.record}</td></tr>)}</tbody>
              </table>
            </div>
            <Source>{c.byDecadeNote}</Source>
          </div>
          <div>
            <h3 className="h3 list-head">Every total a source has printed since 2015</h3>
            <div className="rows">
              {[...list("printedTotals")].reverse().map((t) => <div className="row" key={t.when}><div className="row-main"><div className="row-title">{t.record}</div></div><div className="row-end"><small>{t.when}</small></div></div>)}
            </div>
            <Source>From the school's releases, the Basketball Hall of Fame and MaxPreps. From 2017-18 on, the season records on this site add up to these totals exactly.</Source>
          </div>
        </div>
      </Section>
      {list("timeline").length > 0 && (
        <Section title={`Coach ${lastName(c.name)} in dates`}>
          <div>
            <ul className="era-points wide">{dates.map((t) => <li key={t.date + t.text}><b>{t.date}</b><span>{whole(t.text)}</span></li>)}</ul>{moreDates("dates")}
          </div>
        </Section>
      )}
      <Section>
        <div className="cols-even">
          <div>
            <h2 className="h2 list-head">Milestone wins</h2>
            <div className="rows">{marks.map((m) => <div className="row" key={m.n}><div className="rec-val small">{m.n.toLocaleString()}</div><div className="row-main">{whole(m.text)}<div className="row-meta">{m.when}</div></div></div>)}</div>
            {moreMarks("milestone wins")}
            <Source>{c.milestonesNote}</Source>
          </div>
          <div><h2 className="h2 list-head">Honors</h2><ul className="plain">{honors.map((h) => <li key={h}>{h}</li>)}</ul>{moreHonors("honors")}</div>
        </div>
      </Section>
      {known.length > 0 && (
        <Section title="Season by season, 2005-06 to today">
          <div className="rows two">
            {cur.played > 0 && <div className="row"><div className="row-main"><div className="row-title">{site.season}</div><div className="row-meta">In progress</div></div><div className="row-end">{recText(cur)}</div></div>}
            {years.map((s) => (
              <div className="row" key={s.season}>
                <div className="row-main"><div className="row-title">{pageOn(`season-${s.season}`) ? <a href={`/season-${s.season}`}>{s.season}</a> : s.season}</div><div className="row-meta">{s.finish}</div></div>
                <div className="row-end">{recText(s)}</div>
              </div>
            ))}
          </div>
          {moreYears("seasons")}
          <Source>No source has a season record from before 2005-06. Every season, with what is known about it, is on the Every Season page.</Source>
        </Section>
      )}
      <More items={[["Coaching staff", "/coaching"], ["Every season", "/seasons"], ["Championships", "/championships"], ["The Invitational", "/invitational"], ["Schedule", "/schedule"]]} />
    </>
  );
}

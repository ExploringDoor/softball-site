// All state, all league and player of the year picks: players of the year on top, then one
// line per player per year, with a filter for each kind of honor and a search box.
import { useState } from "react";
import { site } from "../data/site";
import { honors, honorsNote } from "../data/honors";
import { PageHead, Section, Stats, Filter, Pick, Search, Source, PlayerName, More } from "../shared/ui";
import { AlumFace } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { honorWords, isPlayerPick } from "../lib/players";
import { plural } from "../lib/derive";

const TOP = /player of the year/i; // a tournament MVP is not a player of the year: it stays in the year by year list
const list = [...honors].sort((a, b) => b.year - a.year);
const kinds = [...new Set(honors.map((h) => h.honor).filter(Boolean))];
// All picks of one player in one year.
const people = (rows) => [...rows.reduce((m, h) => { const k = `${h.year} ${h.name}`; return m.set(k, [...(m.get(k) || []), h]); }, new Map()).values()];
const line = (h) => [h.gp && plural(h.gp, "game"), h.pts && `${h.pts} points`, h.avg && `${h.avg} a game`].filter(Boolean).join(", ");
const FIRST = 15; // players shown before the button: the page opens short, the button and the search show the rest
const kindWords = kinds.length > 4 ? `${kinds.slice(0, 3).join(", ")} and ${kinds.length - 3} more kinds of honor` : kinds.join(", ").replace(/, ([^,]*)$/, " and $1");

const Picks = ({ rows, words }) => rows.map((h, i) => {
  const what = words(h), by = [h.by, line(h)].filter(Boolean).join(", ");
  return <span key={i}>{i > 0 && ", "}{what || by}{what && by ? <span className="muted"> ({by})</span> : null}</span>;
});

export default function HonorsPage() {
  const [kind, setKind] = useState("all");
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);
  const needle = q.trim().toLowerCase();
  const found = list.filter((h) => (kind === "all" || h.honor === kind) && (!needle || `${h.year} ${h.name} ${h.honor} ${h.team || ""} ${h.by || ""}`.toLowerCase().includes(needle)));
  const all = people(found), shown = more || needle || all.length < FIRST + 5 ? all : all.slice(0, FIRST);
  // Coaches and team awards are picks, not players.
  const players = new Set(honors.filter(isPlayerPick).map((h) => h.name)).size;
  // Faces only when at least three different players are in the list: one portrait four times in a row
  // (a four time winner) reads as a mistake.
  const best = people(list.filter((h) => TOP.test(h.honor)));
  const faces = new Set(best.map(([h]) => h.name)).size > 2 && mostlyFaces(best, ([h]) => alumFace(h.name, h.classOf, h.year));
  return (
    <>
      <PageHead id="honors" kicker="History" title="Honors" sub={`The honors on record for ${site.name}${kindWords ? `: ${kindWords}` : ""}.`} />
      <Section>
        <Stats items={[
          { n: honors.length, label: "Picks" }, players > 0 && { n: players, label: players === 1 ? "Player" : "Players" },
          ...kinds.slice(0, 2).map((k) => ({ n: honors.filter((h) => h.honor === k).length, label: k })),
        ]} />
        <Source>{honorsNote}</Source>
      </Section>
      {best.length > 0 && (
        <Section title="Players of the year">
          <div className="rows two">
            {best.map((rows) => (
              <div className="row" key={`${rows[0].year} ${rows[0].name}`}>
                <span className="rec-val small">{rows[0].year}</span>
                {faces && <AlumFace name={rows[0].name} classOf={rows[0].classOf} year={rows[0].year} />}
                <div className="row-main">
                  <div className="row-title"><PlayerName name={rows[0].name} year={rows[0].year} /></div>
                  {/* The heading says "player of the year" once, so a row says only what goes with it. */}
                  <div className="row-meta"><Picks rows={rows} words={(h) => [h.honor.replace(/,?\s*player of the year/i, "").trim(), h.team].filter(Boolean).join(", ")} /></div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
      <Section title="Year by year">
        <div className="tools">
          <Search wide value={q} onChange={setQ} label="Search the honors" hint="Search a name or a year" />
          {kinds.length > 6
            ? <Pick label="Honor" value={kind} onChange={setKind} options={[["all", "Every honor"], ...kinds.map((k) => [k, k])]} />
            : kinds.length > 1 && <Filter options={[["all", "All"], ...kinds.map((k) => [k, k])]} value={kind} onChange={setKind} label="Honor" />}
          <span className="label tools-count">{plural(found.length, "pick")}</span>
        </div>
        {[...new Set(shown.map(([h]) => h.year))].map((y) => (
          <div className="year" key={y}>
            <h3 className="era-years">{y}</h3>
            <div className="rows">
              {shown.filter(([h]) => h.year === y).map((rows) => (
                <div className="row" key={rows[0].name}>
                  <div className="row-main"><div className="row-title"><PlayerName name={rows[0].name} year={y} /></div><div className="picks"><Picks rows={rows} words={honorWords} /></div></div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {shown.length < all.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setMore(true)}>Show all {plural(found.length, "pick")}</button></div>}
        {found.length === 0 && <p className="note">Nothing matches that search.</p>}
      </Section>
      <More items={[["1,000 point club", "/thousand"], ["Record book", "/records"], ["All time greats", "/alumni"], ["Past rosters", "/rosters"]]} />
    </>
  );
}

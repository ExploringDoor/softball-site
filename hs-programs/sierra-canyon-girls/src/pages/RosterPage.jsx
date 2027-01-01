// Varsity roster: every row opens that player's page. Sorts by number, name or class,
// and still reads well when the school prints no numbers, heights or photos.
import { useState } from "react";
import { site } from "../data/site";
import { rosterSource } from "../data/roster";
import { headCoach } from "../data/coaches";
import { PageHead, Section, Empty, Filter, Source, More } from "../shared/ui";
import { Face } from "../shared/photos";
import { StatLeaders } from "../home/blocks";
import { playerPages, hasOnRoster, currentLine, lineNumbers, linesOf } from "../lib/players";
import { photosOf, mostlyFaces } from "../lib/photos";

export default function RosterPage() {
  const num = hasOnRoster("num"), cls = hasOnRoster("cls");
  const [sort, setSort] = useState(num ? "num" : "name");
  const list = playerPages(sort);
  // With a photo for at least half of the team every row has a face and the number joins the line
  // under the name. Else the number leads the row.
  // On this site a third is enough: seven players can be told by their number in the school's two
  // team photos, and the others get a tile with their number.
  const faces = mostlyFaces(list, (p) => p.photo) || list.filter((p) => p.photo).length * 3 >= list.length;
  const orders = [num && ["num", "By number"], ["name", "By name"], cls && ["cls", "By class"]].filter(Boolean);
  // The right end of a row says what its page holds: this season's scoring, else stats, else photos.
  const more = (p) => {
    const { per, rows } = lineNumbers(currentLine(p)), pts = rows.find((r) => r.total === "pts");
    if (pts) return per ? `${pts.value.toFixed(1)} ppg` : `${pts.value} points`;
    return rows.length || p.log.length || linesOf(p).some((s) => lineNumbers(s).rows.length) ? "Stats" : p.shots.length || photosOf(p.name).length ? "Photos" : "";
  };
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title="Roster" sub={[headCoach && headCoach.name && `Head coach ${headCoach.name}.`, list.length > 0 && "Pick a player for the full page."].filter(Boolean).join(" ") || undefined} />
      <Section>
        {list.length === 0 ? <Empty title="Roster posts here">The {site.season} varsity roster will be listed after tryouts.</Empty> : (
          <>
            {orders.length > 1 && list.length > 1 && <div className="tools"><Filter options={orders} value={sort} onChange={setSort} label="Sort the roster" /></div>}
            <div className="rows two roster">
              {list.map((p) => (
                <a className="row" href={p.path} key={p.slug}>
                  {faces ? <Face name={p.name} photo={p.photo} pos={p.photoPos} tile={p.num} /> : num && <span className="roster-num">{p.num}</span>}
                  <div className="row-main"><div className="row-title">{p.name}</div><div className="row-meta">{[faces && p.num && `No. ${p.num}`, p.pos, p.ht, p.cls].filter(Boolean).join(", ")}</div></div>
                  <span className="row-end small">{more(p)}</span>
                </a>
              ))}
            </div>
            <Source>{rosterSource}</Source>
          </>
        )}
      </Section>
      <StatLeaders always />
      <More items={[["Coaching staff", "/coaching"], ["Schedule", "/schedule"], ["Past rosters", "/rosters"], ["Next level", "/nextlevel"]]} />
    </>
  );
}

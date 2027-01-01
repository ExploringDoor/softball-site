// Photos: the sets first (one night, one title, one day), then single pictures by
// season. Tap a picture to see all of it. Every credit is at the bottom.
import { site } from "../data/site";
import { gallery } from "../data/photos";
import { PageHead, Section, Empty, More } from "../shared/ui";
import { Gallery, Credits } from "../shared/photos";
import { everySet } from "../lib/photos";
import { plural } from "../lib/derive";

export default function PhotosPage() {
  // Title nights and games first: the roster headshots, one like the other, close the page's sets.
  const head = (s) => /^roster-/.test(s.id), all = everySet(), sets = [...all.filter((s) => !head(s)), ...all.filter(head)], inSets = new Set(sets.flatMap((s) => s.photos.map((p) => p.src)));
  const singles = gallery.filter((p) => p && p.src && !inSets.has(p.src));
  const seasons = [...new Set(singles.map((p) => p.season || ""))].sort((a, b) => (a && b ? b.localeCompare(a) : a ? -1 : 1));
  const nothing = !sets.length && !singles.length;
  return (
    <>
      <PageHead id="photos" kicker="Media" title="Photos" sub={`${site.name} basketball in pictures. Tap one to fill the screen, then swipe.`} />
      {nothing && <Section narrow><Empty title="Photos post here">Team photos will be added through the season.</Empty></Section>}
      {sets.length > 0 && (
        <Section>
          {sets.map((s) => (
            <div className="photo-set" key={s.id} id={s.id}>
              <div className="sec-head"><div><h2 className="h2">{s.title}</h2><p className="row-meta">{[s.season, s.sub].filter(Boolean).join(". ")}</p></div><span className="label">{plural(s.photos.length, "photo")}</span></div>
              <Gallery photos={s.photos} first={6} />
            </div>
          ))}
        </Section>
      )}
      {singles.length > 0 && (
        <Section>
          {seasons.map((se) => {
            const list = singles.filter((p) => (p.season || "") === se);
            return <div className="photo-set" key={se || "more"}><div className="sec-head"><h2 className="h2">{se || "More photos"}</h2><span className="label">{plural(list.length, "photo")}</span></div><Gallery photos={list} first={9} /></div>;
          })}
        </Section>
      )}
      {/* The one home of every credit: alumni faces and player pictures of the other pages too. */}
      <Section narrow><Credits /></Section>
      <More items={[["Championships", "/championships"], ["Roster", "/roster"], ["In the press", "/press"], [`Follow the ${site.mascot}`, "/follow"]]} />
    </>
  );
}

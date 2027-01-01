// One whole team picture on the home floor, with the names of everybody in it (albums.js).
import { sets } from "../data/albums";
import { Section, SmallLink } from "../shared/ui";
import { Figure } from "../shared/photos";

export default function HomeFloor({ className }) {
  const s = sets.find((x) => x.id === "zeni-patterson-1000");
  if (!s) return null;
  return (
    <Section className={className} title={s.title} aside={<SmallLink to="/photos">All photos</SmallLink>}>
      <p className="lede home-floor-sub">{s.sub}</p>
      <Figure p={s.photos[0]} tall={620} />
    </Section>
  );
}

// The state banners, large, with the other kinds of title under them in words. The kit's
// BannerWall prints a count for every kind. Here the county tournament is listed by its years
// and not counted, and the sectional count says where the association's list starts.
import { Section, SmallLink, Banners } from "../shared/ui";
import { titlesOf, levelOf, plural } from "../lib/derive";

const years = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

export default function Rafters({ className }) {
  const state = titlesOf("state"), sect = titlesOf("sectional"), county = titlesOf("county"), lv = levelOf("state");
  if (!state.length) return null;
  return (
    <Section className={`rafters${className ? " " + className : ""}`} kicker="Championships" title={plural(state.length, lv.one, lv.plural)} aside={<SmallLink to="/championships">Every title</SmallLink>}>
      <Banners list={state} large />
      <div className="under-lines">
        {sect.length > 0 && <p><b>North sectional champions</b> {plural(sect.length, "time")} since 1961, where the state association's list starts: {years(sect.map((t) => t.year))}.</p>}
        {county.length > 0 && <p><b>Bergen County Jamboree champions</b> in {years(county.map((t) => t.year))}.</p>}
      </div>
    </Section>
  );
}

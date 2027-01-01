// A flat drawing of one store item in the team's own colors with the logo on it.
//   kind  "tee", "hoodie", "zip", "shorts", "hat", else a round decal
//   tone  "team" (the team color), "deep" (its darker step), "spark" (the second color)
import { site } from "../data/site";

const LONG = "M40 22 24 30 9 86l15 5 8-34v49h56V57l8 34 15-5L96 30 80 22c-2 12-38 12-40 0Z";
// cloth: the garment. trim: collar, cuffs, pocket. mark: where the logo sits, [x, y, size].
const CUT = {
  tee: { cloth: "M38 18 22 26 6 50l17 11 8-9v54h58V52l8 9 17-11-16-24-16-8c-6 11-38 11-44 0Z", trim: "M38 18c6 11 38 11 44 0l-5-3c-5 9-29 9-34 0Z", mark: [44, 44, 32] },
  hoodie: { cloth: LONG, trim: "M40 22C37 3 83 3 80 22c-2 15-38 15-40 0ZM43 84h34l7 16H36Z", mark: [46, 46, 28] },
  zip: { cloth: LONG, trim: "M43 21 46 9h28l3 12c-4 8-30 8-34 0ZM58.6 21h2.8v30h-2.8Z", mark: [66, 40, 16] },
  shorts: { cloth: "M28 22h64l13 78H66l-6-40-6 40H15Z", trim: "M28 22h64l2 11H26ZM18 82l-3 18h7l3-18ZM102 82l3 18h-7l-3-18Z", mark: [70, 74, 20] },
  hat: { cloth: "M24 74c0-52 72-52 72 0Z", trim: "M18 72h84v24H18ZM60 18a10 10 0 1 0 .1 0Z", mark: [47, 72, 26] },
  // A plain sticker with the name in type. Round would read as a drawn logo, and this site has none.
  decal: { cloth: "M8 38h104v44H8Z", trim: "", mark: [26, 40, 68], words: true },
};

export default function Garment({ kind, tone = "team" }) {
  const { cloth, trim, mark: [x, y, size], words } = CUT[kind] || CUT.decal;
  return (
    <svg className={`garment tone-${tone}`} viewBox="0 0 120 120" aria-hidden="true">
      <path className="cloth" d={cloth} />
      {trim && <path className="trim" d={trim} />}
      {words && !site.logo
        ? <text className="garment-type" x="60" y="65" textAnchor="middle" fontSize="14.5">{site.schoolShort.toUpperCase()}</text>
        : site.logo
        ? <image href={site.logo} x={x} y={y} width={size} height={size} />
        : <text className="garment-type" x={x + size / 2} y={y + size * 0.62} textAnchor="middle" fontSize={size * 0.44}>{site.initials}</text>}
    </svg>
  );
}

// THE STORY BLOCK (src/home/Signature.jsx): 45 years between section titles, then three banners
// in two seasons. Every line is in research/REPORT.md: the school media guide (p. 84, 151-152,
// 266), Cal-Hi Sports and MaxPreps.
export const story = {
  kicker: "1980 to 2026",
  title: "45 years between section titles, then state and national champions",
  text: [
    "The first CIF Southern Section title came on March 8, 1980: 57-49 over Valley Christian at Long Beach Arena, in Division 1-A. The next one took 45 years. On March 1, 2025 the Lady Knights beat Etiwanda 65-63 at Toyota Arena in Ontario for the Open Division title.",
    "One year later they beat Archbishop Mitty 56-49 at Golden 1 Center in Sacramento for the first state title in program history. On April 6, 2026, MaxPreps finished its national rankings with Ontario Christian first, at 34-2.",
  ],
  // The row of banner years. gap: the seasons between two banners without a section title.
  banners: [
    { year: "1980", what: "CIF-SS Division 1-A", href: "/season-1979-80" },
    { gap: 44, words: "44 seasons" },
    { year: "2025", what: "CIF-SS Open Division", href: "/season-2024-25" },
    { year: "2026", what: "State Open Division", href: "/championships#2026-state" },
    { year: "2026", what: "No. 1, MaxPreps final national ranking", href: "/championships#2026-national" },
  ],
  numbers: [
    { n: "441", label: "Students, as printed on the 2026 Open Division bracket" },
    { n: "34-2", label: "The 2025-26 record, the most wins in program history" },
    { n: "7", label: "Section finals: 1979, 1980, 2020, 2021, 2022, 2025, 2026" },
  ],
  photo: { src: "/photos/2026-above.jpg", w: 1600, h: 1066, alt: "The 2025-26 team seen from above, standing on the gold O at center court with a ball held up", caption: "The 2025-26 team on the center court O at the Knights Center" },
  buttons: [{ label: "Championships", href: "/championships" }, { label: "The 2025-26 season", href: "/season-2025-26" }],
};

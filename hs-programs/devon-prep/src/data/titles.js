// CHAMPIONSHIPS
// The school's own list (dpathletics.org team page, read Dec. 24, 2026): three
// league titles, nine district titles, four state titles. Title game details
// come from game stories; see research/REPORT.md. Titles before 2012 are listed
// by year only because no source gives a score, an opponent or a coach.
//   tag   the small line on the banner (class or league), written as the school writes it
export const levels = [
  { key: "state", label: "PIAA State Champions", short: "State", plural: "state championships", one: "state championship", chase: true },
  { key: "district", label: "District Champions", short: "District", plural: "district titles", one: "district title", chase: true },
  { key: "league", label: "League Champions", short: "League", plural: "league titles", one: "league title", chase: false },
];

export const titles = [
  { year: 1971, season: "1970-71", level: "league", tag: "Suburban League", note: "Suburban League champions, as listed by the school" },
  { year: 1979, season: "1978-79", level: "league", tag: "BAL", note: "BAL champions, as listed by the school" },
  { year: 1985, season: "1984-85", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1989, season: "1988-89", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1996, season: "1995-96", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1999, season: "1998-99", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 2005, season: "2004-05", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 2005, season: "2004-05", level: "league", tag: "SCCL", note: "SCCL champions, as listed by the school" },
  { year: 2011, season: "2010-11", level: "district", tag: "District 1 AA", coach: "Bill Frio", record: "19-7", note: "District 1 Class AA, as listed by the school" },
  { year: 2012, season: "2011-12", level: "district", tag: "District 1 AA", coach: "Bill Frio", record: "11-14", note: "District 1 Class AA, as listed by the school" },
  { year: 2022, season: "2021-22", level: "state", tag: "PIAA 3A", coach: "Jason Fisher", record: "19-8", opponent: "Aliquippa", score: "76-58", site: "Giant Center, Hershey", when: "March 26, 2022", photos: [
    { src: "/photos/title-2022-banner.jpg", alt: "The 2022 Devon Prep team in front of the school with a PIAA 3A State Champions banner and the trophy draped with a net", w: 1600, h: 1066, wide: true, caption: "2022 PIAA Class 3A champions, back at school with the banner and the trophy. Photo from the school's site." },
  ] },
  { year: 2024, season: "2023-24", level: "district", tag: "District 12 3A", coach: "Jason Fisher", record: "15-13", opponent: "Math, Civics and Sciences", score: "53-33", site: "West Philadelphia High School" },
  { year: 2024, season: "2023-24", level: "state", tag: "PIAA 3A", coach: "Jason Fisher", record: "15-13", opponent: "Franklin Area", score: "60-56", site: "Giant Center, Hershey", when: "March 23, 2024", photos: [
    { src: "/photos/title-2024-hershey-bound.jpg", alt: "The 2024 Devon Prep team in a gym, each player holding up a Hershey bar", w: 1440, h: 754, wide: true, caption: "Hershey bars after the state semifinal win, March 19, 2024. Photo from the team's Instagram." },
    { src: "/photos/title-2024-net.jpg", alt: "A backboard and rim with the net cut off", w: 1290, h: 699, caption: "The net came home, March 23, 2024" },
    { src: "/photos/title-2024-trophy.jpg", alt: "The 2024 Class 3A state championship trophy and a net on a car seat", w: 800, h: 1000, caption: "The 2024 trophy" },
  ] },
  { year: 2025, season: "2024-25", level: "district", tag: "District 12 4A", coach: "Jason Fisher", record: "23-4", note: "District 12 Class 4A, as listed by the school" },
  { year: 2025, season: "2024-25", level: "state", tag: "PIAA 4A", coach: "Jason Fisher", record: "23-4", opponent: "Berks Catholic", score: "55-39", site: "Giant Center, Hershey", when: "March 27, 2025", photos: [
    { src: "/photos/title-2025-final.jpg", alt: "A Devon Prep player lays the ball in over a Berks Catholic defender in the 2025 Class 4A final", w: 1154, h: 1290, caption: "The 2025 final against Berks Catholic. Photo from the team's Instagram." },
    { src: "/photos/title-2025-trophy.jpg", alt: "The 2025 state championship trophy wrapped in a net and buckled into a car seat", w: 800, h: 1000, caption: "The 2025 trophy, buckled in for the ride home" },
  ] },
  { year: 2026, season: "2025-26", level: "state", tag: "PIAA 4A", coach: "Jason Fisher", record: "10-18", opponent: "Obama Academy", score: "58-41", site: "Giant Center, Hershey", when: "March 19, 2026", last: true, photos: [
    { src: "/photos/team-2026-champions.jpg", alt: "The 2026 Devon Prep team and coaches with the PIAA Class 4A trophy and champions sign at the Giant Center", w: 1800, h: 1200, wide: true, caption: "2026 PIAA Class 4A champions at the Giant Center. Photo from the school's athletics site." },
    { src: "/photos/title-2026-final-shot.jpg", alt: "A Devon Prep player rises to the basket during the 2026 Class 4A final", w: 1400, h: 934, caption: "The 2026 final" },
    { src: "/photos/title-2026-pit.jpg", alt: "Devon Prep students in gold cheer at the 2026 Class 4A championship game", w: 1600, h: 1067, caption: "The Devon Pit in Hershey, 2026" },
  ] },
];

// Deep runs that did not end with a banner.
export const deepRuns = [
  { year: 2010, what: "District 1 Class AA final", note: "A 19-6 season under Bill Frio that also reached the second round of the state tournament." },
  { year: 2021, what: "Catholic League semifinal", note: "9-5 in the third season in the Philadelphia Catholic League." },
  { year: 2023, what: "PIAA Class 3A quarterfinal", note: "Wins over Saucon Valley and Mid Valley, then a one point loss to Trinity." },
  { year: 2025, what: "Catholic League semifinal", note: "Played Roman Catholic at the Palestra on Feb. 19, 2025, five weeks before the state final." },
];

// One real photo for the banner block on the home page and the top of the
// Championships page: the program's own picture of all four state trophies.
export const bannerPhoto = { src: "/photos/trophies-four.jpg", alt: "Four PIAA state championship trophies in a row, each draped with a net", w: 1438, h: 753, caption: "The four state trophies: 2022, 2024, 2025 and 2026. Photo from the team's Instagram." };

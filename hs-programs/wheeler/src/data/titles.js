// CHAMPIONSHIPS
// State titles counted on the GHSA boys basketball champions table (ghsa.net/node/166):
// 11. Finals, sites and dates from the Georgia High School Basketball Project
// brackets, Cobb Schools, the AJC and MaxPreps. See research/REPORT.md.
// Region titles are NOT listed as banners: the AJC counts 24, but no source lists
// the years, and a banner needs a year.
export const levels = [
  { key: "state", label: "GHSA State Champions", short: "State", plural: "state championships", one: "state championship", chase: true },
];

export const titles = [
  { year: 1994, season: "1993-94", level: "state", cls: "Class 4A", coach: "Doug Lipscomb", record: "19-11", opponent: "Valdosta", score: "62-57", site: "Alexander Memorial Coliseum, Georgia Tech", date: "March 12, 1994" },
  { year: 2002, season: "2001-02", level: "state", cls: "Class 5A", coach: "Doug Lipscomb", record: "27-3", opponent: "Lakeside", score: "69-55", site: "Macon Coliseum", date: "March 9, 2002" },
  { year: 2003, season: "2002-03", level: "state", cls: "Class 5A", coach: "Doug Lipscomb", record: "30-2", opponent: "Jonesboro", score: "63-56", site: "Georgia Tech", date: "March 2003" },
  { year: 2005, season: "2004-05", level: "state", cls: "Class 5A", coach: "Doug Lipscomb", record: "31-1", opponent: "Norcross", score: "63-47", site: "Gwinnett Arena, Duluth", date: "March 4, 2005" },
  { year: 2009, season: "2008-09", level: "state", cls: "Class 5A", coach: "Doug Lipscomb", record: "25-7", opponent: "Milton", score: "73-53", site: "Gwinnett Arena, Duluth", date: "March 13, 2009" },
  { year: 2015, season: "2014-15", level: "state", cls: "Class 6A", coach: "Doug Lipscomb", record: "30-3", opponent: "Pebblebrook", score: "59-58", site: "Macon Coliseum", date: "March 7, 2015" },
  { year: 2020, season: "2019-20", level: "state", cls: "Class 7A", coach: "Larry Thompson", record: "24-7", opponent: "Grayson", score: "60-59", site: "Macon Coliseum", date: "March 7, 2020" },
  { year: 2021, season: "2020-21", level: "state", cls: "Class 6A", coach: "Larry Thompson", record: "27-5", opponent: "Kell", score: "71-61", site: "Macon Coliseum", date: "March 12, 2021" },
  { year: 2023, season: "2022-23", level: "state", cls: "Class 7A", coach: "Larry Thompson", record: "27-7", opponent: "Cherokee", score: "78-58", site: "Macon Coliseum", date: "March 11, 2023",
    photo: { src: "/photos/title-2023-macon.jpg", w: 1066, h: 798, alt: "The 2023 Wheeler team, coaches and staff with the trophy and the GHSA Champions sign on the Macon Coliseum floor", caption: "2023 state champions, Macon Coliseum. Photo: Cobb County School District." } },
  { year: 2025, season: "2024-25", level: "state", cls: "Class 6A", coach: "Larry Thompson", record: "29-3", opponent: "Newton", score: "61-56", site: "Macon Coliseum", date: "March 8, 2025",
    photo: { src: "/photos/title-2025-macon.jpg", w: 986, h: 555, alt: "The 2025 Wheeler team in white uniforms with the trophy under the GHSA Champions sign at the Macon Coliseum", caption: "2025 state champions, Macon Coliseum. Photo: Cobb County School District." } },
  { year: 2026, season: "2025-26", level: "state", cls: "Class 6A", coach: "Larry Thompson", record: "27-6", opponent: "Pebblebrook", score: "62-52", site: "Macon Coliseum", date: "March 14, 2026",
    photo: { src: "/photos/state-champions-macon.jpg", w: 640, h: 402, alt: "The 2026 Wheeler team, coaches and staff with the trophy and the GHSA Champions sign on the Macon Coliseum floor", caption: "2026 state champions, Macon Coliseum. Photo: Wheeler Athletic Association." },
    more: [
      { src: "/photos/title-2026-trophy.jpg", w: 1400, h: 787, alt: "Amare James, No. 11, holds the state championship trophy between two members of the Wheeler staff", caption: "Amare James (11) with the state championship trophy, March 14, 2026. Photo: Cobb County School District." },
      { src: "/photos/title-2026-landrew-dunk.jpg", w: 900, h: 1599, alt: "Colben Landrew, No. 3, rises for a dunk in the 2026 state final", caption: "Colben Landrew (3) in the 2026 final: 29 points, 12 rebounds. Photo: Cobb County School District." },
    ] },
];

// The road to each title: every state tournament game, from the GHSBP brackets
// (1994 to 2023) and the MaxPreps schedules (2025, 2026).
export const roads = {
  1994: [["First round", "Lithia Springs", "85-73"], ["Quarterfinal", "Clarke Central", "70-56"], ["Semifinal", "Beach", "67-59"], ["Final", "Valdosta", "62-57"]],
  2002: [["First round", "North Gwinnett", "66-51"], ["Second round", "Redan", "71-64"], ["Quarterfinal", "Berkmar", "73-64"], ["Semifinal", "Morrow", "68-52"], ["Final", "Lakeside", "69-55"]],
  2003: [["First round", "Central Gwinnett", "52-50"], ["Second round", "Southwest DeKalb", "66-57"], ["Quarterfinal", "Norcross", "81-51"], ["Semifinal", "Savannah", "51-43"], ["Final", "Jonesboro", "63-56"]],
  2005: [["First round", "Meadowcreek", "118-80"], ["Second round", "North Gwinnett", "82-56"], ["Quarterfinal", "South Gwinnett", "84-80"], ["Semifinal", "Newton", "78-50"], ["Final", "Norcross", "63-47"]],
  2009: [["First round", "Harrison", "84-66"], ["Second round", "Peachtree Ridge", "64-53"], ["Quarterfinal", "Norcross", "60-44"], ["Semifinal", "Westlake", "71-54"], ["Final", "Milton", "73-53"]],
  2015: [["First round", "Centennial", "64-37"], ["Second round", "Douglas County", "87-68"], ["Quarterfinal", "Newton", "72-54"], ["Semifinal", "Tucker", "74-64"], ["Final", "Pebblebrook", "59-58"]],
  2020: [["First round", "Etowah", "68-43"], ["Second round", "Shiloh", "65-64"], ["Quarterfinal", "Berkmar", "53-43"], ["Semifinal", "Milton", "59-47"], ["Final", "Grayson", "60-59"]],
  2021: [["First round", "Sequoyah", "75-59"], ["Second round", "Lanier", "77-64"], ["Quarterfinal", "Richmond Hill", "61-47"], ["Semifinal", "Centennial", "73-63"], ["Final", "Kell", "71-61"]],
  2023: [["First round", "Milton", "81-64"], ["Second round", "North Gwinnett", "74-49"], ["Quarterfinal", "McEachern", "79-71"], ["Semifinal", "Grayson", "67-55"], ["Final", "Cherokee", "78-58"]],
  2025: [["First round", "Colquitt County", "90-38"], ["Second round", "Chapel Hill", "76-56"], ["Quarterfinal", "Norcross", "80-50"], ["Semifinal", "Grayson", "68-53"], ["Final", "Newton", "61-56"]],
  2026: [["First round", "Osborne", "90-58"], ["Second round", "South Forsyth", "98-45"], ["Quarterfinal", "North Gwinnett", "70-48"], ["Semifinal", "McEachern", "56-52"], ["Final", "Pebblebrook", "62-52"]],
};

// The retired number banners on the gym wall, shown with the notes below.
export const wallPhoto = { src: "/photos/retired-banners.jpg", w: 1400, h: 786, alt: "Two navy and gold banners on the gym wall: Wheeler 0, Jaylen Brown, 2011-2015 and Wheeler 4, Isaiah Collier, 2019-2023", caption: "The retired numbers of Jaylen Brown and Isaiah Collier on the gym wall, February 2026. Photo: Cobb County School District." };

// Other counts a source gives, shown under the banner wall.
export const titleNotes = [
  "24 region championships, by the Atlanta Journal-Constitution's count in February 2026. The 2026 region final was an 85-62 win over Cherokee on February 19.",
  "18 state Final Fours and 37 state tournament teams since 1967.",
  "Wheeler became the sixth Georgia school with ten boys basketball state titles in 2025 (Cobb Schools).",
  "In 2005 Wheeler became the first Georgia school in 54 years to win three state titles in four years (NHSCA Hall of Fame). It did it again from 2020 to 2023.",
];

// Deep runs that did not end with a banner.
export const deepRuns = [
  { year: 1995, what: "State final", note: "Class 4A. A 67-65 loss to unbeaten Dunwoody in Albany, one year after the first title." },
  { year: 1996, what: "State Final Four", note: "Class 4A. Won the first 30 games of the season." },
  { year: 2006, what: "State Final Four", note: "Class 5A. 29-2." },
  { year: 2008, what: "State final", note: "Class 5A. 30-3, a 57-54 loss to Norcross at Gwinnett Arena." },
  { year: 2013, what: "State Final Four", note: "Class 6A. A two point loss at Georgia Tech." },
  { year: 2014, what: "State final", note: "Class 6A. 28-6, runner-up to Tift County at the Macon Coliseum." },
  { year: 2024, what: "State Final Four", note: "Class 7A. 25-6, the semifinal at Georgia State." },
];

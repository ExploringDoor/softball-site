// COACHES. Every line is in research/REPORT.md, section 3, with its source.

export const headCoach = {
  name: "Fran Burbidge",
  title: "Head Coach",
  since: "2019",
  // His portrait is on the school's staff directory, but the image host there
  // forbids automated copying. Drop a captured file in public/photos/staff/ and
  // name it here ("/photos/staff/fran-burbidge.jpg"). Until then: initials.
  photo: "",
  photoPos: "50% 15%",
  homeLine: "Head coach since 2019. Six league titles and four state championships in seven seasons, and more than 40 years on the bench.",
  bio: [
    "Fran Burbidge took over the Westtown girls program in 2019. In his first season the Moose won the Friends Schools League for the first time in 23 years. They have won it every year a champion has been crowned since, and added four straight PAISAA state championships from 2022 to 2025.",
    "A 1971 graduate of Cardinal O'Hara High School, Burbidge has coached for more than 40 years. He was an assistant to Bobbi Morgan with the Cabrini women's team, then head coach at Ursuline Academy in Delaware, where he coached Elena Delle Donne. He coached Breanna Stewart in AAU with the Philadelphia Belles and worked with Blue Star Basketball and U.S. Junior Nationals.",
    "He spent four seasons as head coach at Bishop Shanahan, from 2013-14 through 2016-17, winning the Ches-Mont League in 2015, 2016 and 2017. Before he came to Westtown he had coached nine McDonald's All-Americans and 11 Gatorade state players of the year, the Inquirer reported in March 2022.",
    "In 2024 he was named head coach of the East team for the McDonald's All-American Game in Houston.",
  ],
  // No source prints a career total, so there is no career base. The Westtown
  // record is counted from the season records on this site (lead's ruling).
  careerBase: null,
  hereNote: "Through 2025-26, counted from season records. No source prints a career total.",
  hereThrough: "2025-26",
  years: "40+",
  stops: [
    { school: "Ursuline Academy (Delaware)", years: "Years not found", note: "Coached Elena Delle Donne" },
    { school: "Bishop Shanahan", years: "2013-14 to 2016-17", note: "Ches-Mont champions 2015, 2016, 2017" },
    { school: "Westtown", years: "2019-20 to today", here: true, note: "6 league titles, 4 state titles" },
  ],
  milestones: [],
  // Dated moments of his time at Westtown.
  timeline: [
    { date: "2020-02-07", text: "First season: a 55-46 win over Moorestown Friends ends a 23 year wait for a league title." },
    { date: "2022-03-05", text: "The first state championship in program history, 51-50 over Penn Charter." },
    { date: "2023-03-31", text: "Westtown plays in a national tournament for the first time in any sport (GEICO Nationals, ESPNU)." },
    { date: "2024-04-02", text: "Head coach of the East team at the McDonald's All-American Game in Houston." },
    { date: "2025-03-02", text: "A fourth straight PAISAA state title." },
    { date: "2026-02-13", text: "A sixth straight Friends Schools League title." },
  ],
  honors: [
    "Head coach, East team, McDonald's All-American Game, 2024",
    "Daily Local News All-Area Coach of the Year, 2016-17 (Bishop Shanahan)",
    "Three straight Ches-Mont League titles at Bishop Shanahan: 2015, 2016, 2017",
    "Coached nine McDonald's All-Americans and 11 Gatorade state players of the year before Westtown",
  ],
};

// 2026-27 assistants as listed on the school's team page.
// Titles as the school's staff directory prints them. Photos: same note as above.
export const staff = [
  { name: "Greg Alessandroni", role: "Assistant Coach", note: "Girls Varsity Basketball Assistant Coach, Westtown Athletics", photo: "" },
  { name: "Vince Cattano", role: "Assistant Coach", note: "Girls Varsity Basketball Assistant Coach, Westtown Athletics. Also an assistant with the Philly Rise club program (Inquirer, June 2024)", photo: "" },
];

// No source names a Westtown girls head coach before 2019-20, so there is no
// list of every head coach. Left empty on purpose.
export const coachHistory = [];

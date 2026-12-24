// COACHES. Sources in research/REPORT.md section 4.
// The career record is the program's own figure: 651-224 entering 2026-27, printed on
// the program's camp site (read Dec 24, 2026). The site adds this season's finals.

export const headCoach = {
  name: "Glenn Farello",
  title: "Head Coach",
  since: "2007-08",
  photo: "/photos/coach-farello.jpg",          // from the program's own Naismith post of Mar. 17, 2026, which names him
  photoPos: "50% 12%",
  photoNote: "Picture from the program's Naismith Coach of the Year post, March 2026 (team's Instagram, @pvihoops).",
  bio: [
    "Glenn Farello is in his 20th year as head coach at St. Paul VI and his 29th as a head coach. His Paul VI teams have won nine VISAA Division I state championships, six WCAC tournament titles and nine WCAC regular season titles, and the 2024 and 2026 teams finished No. 1 in the final MaxPreps Top 25.",
    "In 2026 he was named the Jersey Mike's Naismith Boys High School Coach of the Year and the MaxPreps National Coach of the Year. He and Jordan Smith Jr. were the seventh coach and player from the same team to win both Naismith trophies in one year, and the first from a Catholic high school.",
    "Farello is a graduate of Edgewood High School in Ashtabula, Ohio. He was a volunteer assistant and then the head coach at Eleanor Roosevelt High School in Greenbelt, Maryland, where his program bio lists a 2002 Maryland state championship, before Paul VI hired him in 2007. His fifth team at Paul VI won the first WCAC title in school history. He is also an assistant athletic director at the school.",
    "His career record stood at 651-224 entering 2026-27, per the program's camp site, including 157-21 over the last five seasons and 81-4 in WCAC games in that span. The program counts more than 90 of his players who went on to play in college.",
  ],
  careerBase: { w: 651, l: 224, through: "2025-26" },
  hereLabel: "At Paul VI, counted from MaxPreps",
  careerNote: "651-224 entering 2026-27, per the program's camp site. This season's wins are added from the schedule.",
  stops: [
    { school: "Eleanor Roosevelt (Greenbelt, Maryland)", years: "About nine seasons before 2007", w: null, l: null, note: "Record not published" },
    { school: "Paul VI", years: "2007-08 to today", w: 482, l: 162, here: true },
  ],
  stopsNote: "The Paul VI record is counted from the MaxPreps season pages for 2007-08 through 2025-26, plus this season's finals.",
  milestones: [],
  honors: [
    "Jersey Mike's Naismith Boys High School Coach of the Year: 2026",
    "MaxPreps National Coach of the Year: 2025-26",
    "All-Met Coach of the Year: 2025",
    "WCAC Coach of the Year: 2012, 2018, 2019, 2024, 2026",
    "VISAA Coach of the Year: 2009, 2012, 2014, 2018, 2020, 2022, 2023, 2024, 2026",
    "Selected to coach in the 2020 Jordan Brand Classic",
    "Teams ranked in the national Top 25 in 19 seasons, per the program",
  ],
};

// The school has posted one assistant for 2026-27 (MaxPreps staff page).
export const staff = [
  { name: "Tracy Williams", role: "Assistant Coach", note: "On the staff since at least 2023-24, per the school's media guides.", photo: "" },
];

// Head coaches before 2007-08 are not named by any source we could open.
export const coachHistory = [
  { name: "Glenn Farello", years: "2007-08 to today", w: 482, l: 162, note: "Nine state titles, six WCAC titles, two MaxPreps national titles. Paul VI record through 2025-26, counted from MaxPreps season pages.", current: true },
];

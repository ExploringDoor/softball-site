// COACHES
// Sources: Wheeler Athletic Association boys basketball and staff pages, Cobb
// Schools stories, East Cobb News (July 21, 2017), ITG Next (2021, 2025), NHSCA
// Hall of Fame, Patch (Dec. 16, 2012), GHSBP. See research/REPORT.md.

export const headCoach = {
  name: "Larry Thompson",
  title: "Head Coach",
  since: "2017-18",
  photo: "",
  photoPos: "50% 15%",
  bio: [
    "Larry Thompson was named Wheeler's head coach in July 2017, following Doug Lipscomb's 25 seasons. He came from Greenforest-McCalep Christian Academy in Decatur, where his teams won GHSA Class A private school state championships.",
    "At Wheeler he has won five GHSA state titles: 2020, 2021, 2023, 2025 and 2026. The 2021 and 2026 titles each completed a back to back pair, and the Wildcats have played in the state final in Macon five times in seven seasons. The 2026 semifinal win over McEachern was his seventh Final Four win with Wheeler.",
    "Thompson played college basketball at South Alabama. His mother coached high school girls basketball and softball. He builds a national schedule most years, with at least one long trip early in the season, so the team is tested before the state tournament. Wheeler is a Nike Elite program.",
  ],
  // His record AT WHEELER only, added up from the MaxPreps season pages for 2017-18
  // through 2025-26. No source prints a career record across both schools.
  careerBase: { w: 219, l: 63, through: "2025-26" },
  baseLabel: "Wins at Wheeler",
  baseNote: "Record at Wheeler, counted from the MaxPreps season pages for 2017-18 on and this season's finals.",
  stops: [
    { school: "Wheeler", years: "2017-18 to today", here: true },
  ],
  milestones: [],
  honors: [
    "GHSA state champions at Wheeler: 2020 (Class 7A), 2021 (Class 6A), 2023 (Class 7A), 2025 (Class 6A), 2026 (Class 6A)",
    "Back to back state titles twice: 2020 and 2021, 2025 and 2026",
    "Seven Final Four wins with Wheeler through March 2026",
    "Finished the 2025-26 season ranked No. 11 in the nation (Cobb Schools)",
    "Coached Mr. Georgia Basketball winners Isaiah Collier (2023, also the Naismith High School Player of the Year) and Colben Landrew (2026)",
  ],
};

export const staff = [
  { name: "Richarde McCray", role: "Assistant Coach", note: "" },
  { name: "Frank Pinson", role: "Assistant Coach", note: "" },
  { name: "Joshua Astarita", role: "Assistant Coach", note: "" },
];

// Every head coach a source names, oldest first. The coaches from 1965 to 1991 are
// known only from state tournament brackets, so their years are the seasons a
// source ties to them, not full tenures.
export const coachHistory = [
  { name: "Ken Brewer", years: "State tournament teams of 1972, 1974 and 1977", w: null, l: null, note: "Full tenure not found." },
  { name: "Matt Miller", years: "State quarterfinal team of 1991", w: null, l: null, note: "24-5 in 1990-91. Full tenure not found." },
  { name: "Doug Lipscomb", years: "1992-93 to 2016-17", w: null, l: null, note: "Six state titles (1994, 2002, 2003, 2005, 2009, 2015) and more than 600 wins in 25 seasons. Win No. 500 came on December 11, 2012. The home gym carries his name." },
  { name: "Larry Thompson", years: "2017-18 to today", w: 219, l: 63, note: "Five state titles (2020, 2021, 2023, 2025, 2026). Record through 2025-26, counted from MaxPreps.", current: true },
];

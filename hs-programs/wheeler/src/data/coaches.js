// COACHES
// Sources: Wheeler Athletic Association boys basketball and staff pages, Cobb
// Schools stories, East Cobb News (July 21, 2017), ITG Next (2021, 2025), NHSCA
// Hall of Fame, Patch (Dec. 16, 2012), GHSBP. See research/REPORT.md.

export const headCoach = {
  name: "Larry Thompson",
  title: "Head Coach",
  since: "2017-18",
  // From the Wheeler Athletic Association boys basketball page, where it sits in the
  // same block as "Head Coach Larry Thompson". 184 pixels wide, so it is shown small.
  photo: "/photos/coach-larry-thompson.jpg",
  photoPos: "50% 15%",
  photoCredit: "Photo: Wheeler Athletic Association.",
  // Wide photos under the bio. Captions name nobody the source does not name.
  photos: [
    { src: "/photos/title-2026-celebration.jpg", w: 1260, h: 900, alt: "Wheeler players and a coach crowd around the state championship trophy, index fingers raised", caption: "The 2026 state champions with the trophy at the Macon Coliseum, March 14, 2026. Photo: Cobb County School District." },
    { src: "/photos/sideline-huddle.jpg", w: 640, h: 405, alt: "A Wheeler coach talks with three players on the sideline during a game", caption: "On the sideline. Photo: Wheeler Athletic Association." },
  ],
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
    "Georgia Basketball Coaches Association Class 6A Coach of the Year, 2026",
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

// The one photo on file of the staff together. No source pairs a face with an assistant's
// name, so the assistants keep their initials and this photo carries its own caption.
export const staffPhoto = { src: "/photos/coaches-with-landrew.jpg", w: 1200, h: 674, alt: "Colben Landrew in a Huskies shirt stands with three Wheeler basketball coaches in front of a Wheeler Wildcats backdrop", caption: "Colben Landrew with his Wheeler basketball coaches on the day he picked UConn, October 15, 2025. Photo: Cobb County School District." };

// Every head coach a source names, oldest first. The coaches from 1965 to 1991 are
// known only from state tournament brackets, so their years are the seasons a
// source ties to them, not full tenures.
export const coachHistory = [
  { name: "Ken Brewer", years: "State tournament teams of 1972, 1974 and 1977", w: null, l: null, note: "Full tenure not found." },
  { name: "Matt Miller", years: "State quarterfinal team of 1991", w: null, l: null, note: "24-5 in 1990-91. Full tenure not found." },
  { name: "Doug Lipscomb", years: "1992-93 to 2016-17", w: null, l: null, note: "Six state titles (1994, 2002, 2003, 2005, 2009, 2015) and more than 600 wins in 25 seasons. Win No. 500 came on December 11, 2012. The home gym carries his name." },
  { name: "Larry Thompson", years: "2017-18 to today", w: 219, l: 63, note: "Five state titles (2020, 2021, 2023, 2025, 2026). Record through 2025-26, counted from MaxPreps.", current: true },
];

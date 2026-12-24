// COACHES. Sources in research/REPORT.md, section 4.
// Seth Berger is confirmed as 2026-27 head coach on the school's team page
// (opened Dec. 24, 2026). No source prints his career record, so there is no
// career base and no "career wins" number. The Westtown record on the coach
// page is added up from seasons.js and says so (lead's ruling). A reported
// milestone that only one source carries, with the name misprinted, is left off.

export const headCoach = {
  name: "Seth Berger",
  title: "Head Coach",
  since: "2007-08",
  photo: "",
  photoPos: "50% 15%",
  bio: [
    "Seth Berger has led the Westtown boys program since the 2007-08 season. He came to the bench as a volunteer assistant in 2005 and took over as head coach two years later.",
    "Born in Brooklyn and raised in Manhattan, he played junior varsity basketball at Penn, spent two years working on Capitol Hill, earned an MBA at Wharton and cofounded the basketball shoe and apparel company AND1 before he turned to coaching.",
    "His first team went 13-10, up from 3-15 the year before. Since then Westtown has won 10 Friends Schools League titles and 4 PAISAA state championships, including the first state team title in any sport in school history in 2016. Four of his former players have been first round NBA draft picks.",
    "He coached both of his sons at Westtown: T.J., class of 2020, and Quin, class of 2022, who scored 17 points in the 2022 state final.",
  ],
  careerBase: null,
  hereNote: "Through 2025-26, counted from the season records on the Every Season page. Some early seasons are incomplete in the sources and no official total is published.",
  hereThrough: "2025-26",
  stops: [
    { school: "Westtown", years: "2007-08 to today", here: true, note: "10 league titles, 4 state titles" },
  ],
  milestones: [],
  timeline: [
    { date: "2012-02-18", text: "The first state final in program history, days after the first league title since 1986." },
    { date: "2014-02-11", text: "A 65-39 win over Academy of the New Church starts a run of eight straight league title seasons." },
    { date: "2016-02-27", text: "The first state championship, 73-65 over Germantown Academy: the first state team title in any sport in school history." },
    { date: "2017-02-25", text: "Back to back state titles and a 32-2 season." },
    { date: "2020-02-22", text: "A third state title, 72-59 over Malvern Prep." },
    { date: "2022-03-05", text: "A fourth state title, 46-41 over Perkiomen School at La Salle." },
    { date: "2026-02-13", text: "League title No. 10 as head coach, the program's 11th." },
  ],
  honors: [
    "Pennsylvania all state Non-PIAA co-coach of the year, 2022",
    "Coached three McDonald's All-Americans: Mo Bamba (2017), Cam Reddish (2018), Dereck Lively II (2022)",
    "Four first round NBA draft picks: Papagiannis (2016), Bamba (2018), Reddish (2019), Lively (2023)",
    "Eight straight league title seasons, 2014 to 2022",
  ],
};

// 2026-27 staff as listed on the school's team page.
export const staff = [
  { name: "Paul Manning", role: "Associate Head Coach", note: "" },
  { name: "Tyler Martin", role: "Associate Head Coach", note: "", photo: "/photos/coaches/tyler-martin.jpg" },
  { name: "Rashan Bellinger", role: "Assistant Coach", note: "Welcomed to the staff in the team's own announcement.", photo: "/photos/coaches/rashan-bellinger.jpg" },
  { name: "Nan Yiljep", role: "Assistant Coach", note: "" },
];

// Head coaches found in the sources. No coach is named for 1985 to 1999 or for
// 2003-04 to 2006-07, so those years are not listed.
export const coachHistory = [
  { name: "Joe Paris", years: "2000-01 to 2002-03 (the seasons found)", w: 24, l: 31, note: "League finalist in 2001. The 2001-02 and 2002-03 records are incomplete." },
  { name: "Seth Berger", years: "2007-08 to today", w: 381, l: 148, note: "10 league titles and 4 state titles. Record counted from season records through 2025-26.", current: true },
];

// COACHES. Sources in research/REPORT.md, section 4.
// Jim Donofrio is confirmed as the 2026-27 head coach by the school's story of
// Oct. 27, 2026, the MaxPreps staff page and league game reports from Dec. 2026.

export const headCoach = {
  name: "Jim Donofrio",
  title: "Head Coach",
  since: "1998-99",
  photo: "/photos/people/jim-donofrio.jpg",     // from the program's camp site Coaches page, beside his name
  photoPos: "50% 15%",
  bio: [
    "Jim Donofrio is a 1981 graduate of Plymouth Whitemarsh who played for Hank Stofko, went to Temple, and spent years in the business world before Al Angelos asked him back to coach the junior varsity in the early 1990s. He has said he knew on the first day that he was where he belonged.",
    "He became head coach in 1998 and won his first game 53-51 over William Tennent. Since then the Colonials have won a state title (2010), three District 1 titles (2016, 2023, 2026), two Suburban One League Tournament titles and 18 league titles, and have twice won more than 50 home games in a row.",
    "He teaches English and philosophy at the high school, started the PW summer camps in 1999 and has directed every one of them. Before every practice and every game each player gets an envelope with a quote chosen for that day.",
    "On Dec. 4, 2026 he passed Stofko for the most wins in school history. Six weeks earlier the school announced that the NFHS and the PIAA had named him Pennsylvania's Boys Basketball Coach of the Year for 2025-26.",
  ],
  // 583 wins entering 2026-27: the league site reported win 584 on Dec. 4, 2026.
  // Losses are not published, so the site shows wins only.
  careerBase: { w: 583, l: null, through: "2025-26" },
  careerNote: "counted from league reports",
  stops: [],
  milestones: [
    { n: 1, date: "", text: "First win, 53-51 over William Tennent in the fall of 1998." },
    { n: 500, date: "2022-12-22", text: "Win 500, 78-34 over Wissahickon, with more than 30 former players in the gym." },
    { n: 584, date: "2026-12-04", text: "Win 584, 68-61 over Methacton on opening night, passes Hank Stofko for the school record." },
  ],
  honors: [
    "Pennsylvania Boys Basketball Coach of the Year, 2025-26 (NFHS and PIAA)",
    "Philadelphia Inquirer Coach of the Year, 2010",
    "Times Herald Coach of the Year, seven times",
    "Montgomery County Coaches Hall of Fame, 2017",
    "PW Distinguished Graduates Organization, 2011",
  ],
};

export const staff = [
  { name: "Chuck Moore", photo: "/photos/people/chuck-moore.jpg", role: "Assistant Coach", note: "PW class of 1997, captain of the 1997 state champions, 1,532 career points. Played at Seton Hall and Vanderbilt." },
  { name: "Marc Berman", role: "Assistant Coach", note: "" },
  { name: "DJ Holland", role: "Assistant Coach", note: "" },
  { name: "Alan Glover", role: "Assistant Coach", note: "" },
  { name: "Michael McClure", role: "Assistant Coach", note: "" },
  { name: "Matt Barnthouse", role: "Assistant Coach", note: "" },
];
export const staffSource = "Staff as listed by MaxPreps for 2026-27.";

// Every head coach, oldest first. l: null shows wins only.
export const coachHistory = [
  { name: "Walt Peters", years: "1954-55 to 1956-57", w: null, l: null, note: "Started the program. 3-14 in the first season." },
  { name: "Hank Stofko", years: "1957-58 to 1990-91", w: 583, l: null, note: "33 seasons. State champions 1963, state finalists 1964, four District 1 titles, eight league titles. Montgomery County Coaches Hall of Fame, 2002." },
  { name: "Dave McEvoy", years: "1986-87", w: 8, l: 16, note: "Interim for one season." },
  { name: "Al Angelos", years: "1991-92 to 1997-98", w: 170, l: 37, note: "PW class of 1976. State champions 1997, District 1 champions 1998. Record per the program's camp site." },
  { name: "Jim Donofrio", years: "1998-99 to today", w: null, l: null, note: "State champions 2010. The school record for wins since Dec. 4, 2026.", current: true },
];

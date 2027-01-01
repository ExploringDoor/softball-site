// COACHES. Facts from research/data.json (headCoach, coaches) and REPORT.md section 5.
// Jason Shea is confirmed as this season's head coach by the school's 2026-27 boys basketball page
// and its athletic staff directory, both read on January 1, 2027.

export const headCoach = {
  name: "Jason Shea",
  title: "Head Coach and Athletic Director",
  since: "2013-14",
  photo: "/photos/coaches/jason-shea.jpg",
  photoPos: "50% 18%",
  photoNote: "The school's staff directory photo.",
  photoShort: "",
  wide: {"src": "/photos/coach-shea-2025-scc.jpg", "w": 860, "h": 800, "alt": "Jason Shea in a green blazer holds the plaque that reads SCC Boys Basketball 2025 Tournament Champions", "caption": "Head coach Jason Shea with the 2025 SCC tournament champions plaque. The school uses this picture of him on its boys basketball page.", "who": ["Jason Shea"], "pos": "45% 25%"},
  homeLine: "Captain of the 1996-97 Green Knights, back at Notre Dame since 2003, head coach since 2013-14 and athletic director since 2018.",
  bio: [
    "Jason Shea is a 1997 graduate of Notre Dame. He captained the 1996-97 team to a 17-8 record, averaged 18 points and 10 rebounds, and was an honorable mention All-State pick and an All-Quinnipiac Division selection.",
    "He played at Connecticut College for Glenn Miller and was a senior captain. His teams there went a combined 89-16 and reached the NCAA Division III Elite Eight and Final Four.",
    "He came back to Notre Dame in 2003 as a substitute teacher and freshman coach, taught social studies and business, chaired a department and coached at every level, with ten seasons as an assistant to Gary Palladino. He took over the varsity for 2013-14, and every one of his teams has qualified for the state tournament.",
    "He has been the school's athletic director since July 1, 2018. In that job he established the Athletics Hall of Fame, created the ND Varsity Club and founded the Green Knights Sports Camps. The school named him to its Knights of Honor in 2025.",
  ],
  // The career total the school prints stands at the end of 2024-25, a season behind. The kit's
  // careerBase must stand at the end of LAST season, so it is left empty: no count up, no bar.
  // `printed` is the school's figure, and src/lib/program.js writes the sentence that brings it to
  // today from the 2025-26 row of seasons.js and this season's finals on schedule.js.
  careerBase: null,
  printed: { w: 238, l: 51, through: "2024-25", by: "the school", where: "its Knights of Honor page, fall 2025" },
  stops: [
    { school: "Notre Dame", years: "2013-14 to today", here: true },
  ],
  hereNote: "",
  // Win 200 has no date here on purpose. The school's gallery of January 27, 2024 (Shelton) has the cake and a
  // "200 Career Wins" graphic, but its printed 238-51 puts 199 wins at the end of that day: 238 less 25 wins in
  // 2024-25 and 14 more after that game in 2023-24. One win apart, so no date is claimed. The coach can settle it
  // (2019-20 is the season the sources print two ways). The cake picture stays, captioned with what it shows.
  milestones: [],
  honors: [
    "SCC Coach of the Year: 2017 and 2022, per the conference's list",
    "New Haven Tap-Off Club Coach of the Year: 2016-17",
    "Coach of the Year honors seven times in all, per the school",
    "Knights of Honor, 2025",
  ],
  timeline: [
    { date: "1996-97", text: "Captains Notre Dame to a 17-8 record as a senior." },
    { date: "2003", text: "Returns to Notre Dame as a teacher and freshman coach, then spends ten seasons as an assistant to Gary Palladino." },
    { date: "2013-14", text: "First season as head coach: 14-9." },
    { date: "March 1, 2017", text: "First SCC final as head coach, after a 20-0 regular season and the program's first No. 1 state ranking." },
    { date: "July 1, 2018", text: "Becomes athletic director and stays on as head coach." },
    { date: "March 2, 2022", text: "First SCC championship in program history, 53-45 over Fairfield Prep." },
    { date: "March 17, 2024", text: "First state championship in program history, 52-46 over St. Bernard, to finish 28-0." },
    { date: "March 15, 2025", text: "Second straight Division I state title, 68-55 over St. Bernard." },
    { date: "March 2, 2026", text: "Fifth straight SCC title, 73-51 over Fairfield Prep before a sellout of 3,214." },
  ],
  photos: [
    {"src": "/photos/2023-24/2024-01-27-443.jpg", "w": 1000, "h": 800, "alt": "Jason Shea cuts a cake that reads Congratulations Coach Shea 200 while his players look on", "caption": "Jason Shea cuts the cake for 200 career wins. From the school’s gallery of the Shelton game, January 27, 2024.", "who": ["Jason Shea"], "pos": "60% 30%"},
    {"src": "/photos/2023-24/2024-01-27-445.jpg", "w": 910, "h": 537, "alt": "The team in black warm ups stands around the coach and the cake under a screen that reads Congratulations", "caption": "The team, its coach and the cake. From the school’s gallery of the Shelton game, January 27, 2024."},
  ],
};

// The 2026-27 assistants are not named on any page that could be read.
export const staff = [];
export const staffNote = "Their names are not on the school's site or on MaxPreps yet.";
export const staffPhotos = [];

// Every head coach a source names. Who coached before Gary Palladino was not found.
export const coachHistory = [
  { name: "Gary Palladino", years: "Through 2012-13", note: "The school calls him its long-time bench boss. Jason Shea assisted him for ten seasons. Division champions in 2009-10. His first season and his record were not found." },
  { name: "Jason Shea", years: "2013-14 to today", current: true, note: "238-51 through 2024-25, as the school prints it. Two state championships, five SCC tournament championships and eight SCC division titles." },
];
export const coachHistoryNote = "Only two head coaches could be named. Who coached the 1960, 1998 and 2003 state finalists was not found.";

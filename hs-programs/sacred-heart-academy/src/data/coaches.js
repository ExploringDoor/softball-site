// COACHES. Facts from research/data.json (headCoach, coaches, staff) and REPORT.md.
// Confirmed as this season's head coach three ways on January 1, 2027: the school's athletics page,
// the MaxPreps 2026-27 staff page and the school's signing day post of Nov. 12, 2026.

export const headCoach = {
  name: "Donna Bender Moir",
  title: "Head Coach and Athletic Director, class of 1979",
  since: "1991-92",
  classOf: 1979,
  // No portrait: the one that stood here was cut from a 2022 title picture, and those pictures are not
  // used (see site.js, hero). The school's own graphic for the national award stands lower on the page.
  photo: "",
  wide: null,
  homeLine: "A state champion here as a freshman in 1976 and the head coach since 1991. Every one of her wins has come at Sacred Heart.",
  bio: [
    "Donna Bender Moir, class of 1979, was a freshman on Bunny Daugherty's 1976 state champions and played four years for her. The school calls her the first woman in Kentucky to win the state basketball title as a player and as a coach.",
    "She played basketball and golf at the University of Cincinnati, in coach Ceal Barry's first recruiting class, tried professional golf, and came back to Sacred Heart in 1988 to coach softball and assist Daugherty in basketball.",
    "She was named head basketball coach and athletic director in 1991. She has said she took over a 9-18 team and that Mercy scored 100 in her first game.",
    "Her teams won three straight state titles in 2002, 2003 and 2004 and five straight from 2021 through 2025, the first Kentucky program, boys or girls, to win four and then five in a row. She has been part of all nine of the school's basketball state championships.",
    "As athletic director since 1991, the school credits her department with 92 of its 121 state championships.",
  ],
  // No source prints her record as it stands today, so there is no careerBase and the kit's own
  // count ups and milestone bars stay off. The last PRINTED total is below, with who printed it and
  // when. src/lib/program.js adds the seasons since (seasons.js) and this season's finals
  // (schedule.js) in ONE plain sentence, dated to the latest final, so it moves by itself.
  careerBase: null,
  printed: { w: 839, l: 280, at: "entering the 2025-26 season", through: "2024-25", by: "Towne Post", date: "2025-11-20" },
  // Earlier printed totals the chain was checked against.
  earlier: [
    { w: 800, l: 277, at: "on March 9, 2024", by: "the Courier Journal" },
    { w: 773, l: 270, at: "at the end of 2022-23", by: "the KHSAA record book" },
  ],
  // The Kentucky girls record. The KHSAA record book (as of March 29, 2023) lists Randy Napier first with
  // 886-285. The Courier Journal wrote on March 9, 2024 that he has retired.
  stateRecord: { w: 886, name: "Randy Napier", by: "the KHSAA record book, as of March 29, 2023", final: "The Courier Journal wrote on March 9, 2024 that he has retired" },
  quote: { text: "It's not all me. It's really about the kids.", when: "after win No. 800, March 9, 2024", by: "the Courier Journal" },
  stops: [],
  hereNote: "",
  milestones: [
    { n: 600, date: "Early 2018", text: "Win 600, all of them at Sacred Heart, per the KHSAA." },
    { n: 800, date: "2024-03-09", text: "Win 800: 78-50 over DuPont Manual in the 7th Region final at Valley High School, her fifth straight region title." },
  ],
  honors: [
    "National Girls Basketball Coach of the Year for 2019-20, NFHS Coaches Association",
    "State Girls Basketball Coach of the Year, 2020-21",
    "Courier Journal Kentucky Girls Basketball Coach of the Year, 2022",
    "Kentucky High School Basketball Hall of Fame, class of 2016",
    "Kentucky Athletic Hall of Fame",
    "Metro Athletic Directors Hall of Fame",
    "Louisville Catholic Sports Hall of Fame",
    "Valkyrie Hall of Fame",
    "Francesconi Award, Sacred Heart Schools",
    "Coached the Kentucky All-Stars to a sweep of Indiana, summer 2025",
  ],
  timeline: [
    { date: "1976", text: "State champion as a freshman. The KHSAA linescore of the final, 68-55 over Butler, reads Bender 2." },
    { date: "1979", text: "Graduates from Sacred Heart Academy, then plays basketball and golf at Cincinnati." },
    { date: "1988", text: "Returns to Sacred Heart to coach softball and assist Bunny Daugherty in basketball." },
    { date: "1991", text: "Named head basketball coach and athletic director." },
    { date: "1995", text: "First 7th Region title as head coach." },
    { date: "2002 to 2004", text: "Three straight state titles." },
    { date: "2016", text: "Kentucky High School Basketball Hall of Fame." },
    { date: "Early 2018", text: "Win 600." },
    { date: "Jan. 26, 2021", text: "Named the NFHS Coaches Association's national girls basketball coach of the year for 2019-20." },
    { date: "April 10, 2021", text: "A semifinal and a final won on the same day for the first state title in 17 years." },
    { date: "March 9, 2024", text: "Win 800, in the 7th Region final." },
    { date: "March 16, 2024", text: "Four straight state titles, which no Kentucky team, boys or girls, had done." },
    { date: "March 15, 2025", text: "Five straight: 65-60 over George Rogers Clark at Rupp Arena." },
  ],
  photos: [
    { src: "/photos/coach-2021-national-award.jpg", w: 750, h: 307, alt: "School graphic: Donna Bender Moir, SHA 1979, 2019-20 National Girls Basketball Coach of the Year", caption: "The school's graphic for the national coach of the year award, January 2021." },
  ],
};

export const staff = [
  // Role only, on purpose: nothing about family goes on the site (REPORT.md, section 1).
  { name: "Mackenzie Moir", role: "Assistant Coach", note: "" },
  { name: "Matthew Carson", role: "Assistant Coach", note: "On the KHSAA staff lists since at least 2014." },
  { name: "Bob Tonini", role: "Assistant Coach", note: "Statistician and data coach on the KHSAA rosters. Director of basketball operations in 2014 and 2017." },
];
export const staffNote = "Staff as listed on MaxPreps, read January 1, 2027. The KHSAA postseason roster of March 2025 listed more assistants. Whether they are on the 2026-27 staff was not found.";
export const staffPhotos = [];

// Only two head coaches could be documented. No record is typed for either: no source prints
// Bunny Daugherty's, and the current total is handled in src/lib/program.js.
export const coachHistory = [
  { name: "Bunny Daugherty", years: "By 1975-76, to at least 1988-89", note: "State champions, 1976: 68-55 over Butler. Coach of the Year that season. Kentucky High School Basketball Hall of Fame, class of 2014. Her first season, her last and her record were not found." },
  { name: "Donna Bender Moir", years: "1991-92 to today", note: "8 state titles, 12 7th Region titles and 28 district titles entering 2025-26, per Towne Post.", current: true },
];
export const coachHistoryNote = "Only two head coaches could be documented. No page names anyone between them or gives Bunny Daugherty's record.";

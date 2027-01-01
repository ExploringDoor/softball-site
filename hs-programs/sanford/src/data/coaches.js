// COACHES. Every line is from research/REPORT.md (sections 1 and 5) and research/data.json.
// Khallid Hart is confirmed as head coach for 2026-27 by the MaxPreps team page (read January 1, 2027).

export const headCoach = {
  name: "Khallid Hart",
  title: "Head Coach",
  since: "2023-24",
  // The only pictures of Coach Hart that may be used are from his Marist roster page, as a player (No. 5).
  photo: "/photos/coaches/khallid-hart.jpg",
  photoPos: "50% 15%",
  photoNote: "Hart at Marist, where he played from 2013 to 2017. From his Marist roster page.",
  wide: { src: "/photos/khallid-hart-marist-drive.jpg", w: 1200, h: 800, alt: "Khallid Hart of Marist dribbles past a Manhattan defender", caption: "Khallid Hart (5) drives against Manhattan for Marist", who: ["Khallid Hart"], pos: "62% 25%" },
  photosTitle: "Khallid Hart at Marist",
  homeLine: "Three state titles as a Sanford player, in 2010, 2011 and 2012. A fourth as head coach, in 2025.",
  bio: [
    "Khallid Hart is a Sanford graduate, class of 2012. As a player he won three straight state championships, in 2010, 2011 and 2012. As a senior he scored 19 points in the state final against Newark, was the tournament MVP and was named the DSBA Delaware Player of the Year.",
    "At Marist he was the MAAC Rookie of the Year in 2013-14, made the All-MAAC second team twice and scored 1,879 points, fourth in Marist history when he left.",
    "He came back to Sanford to teach kindergarten and took over the program in 2023-24, going 17-5 and 9-0 in the conference. In his second season the Warriors, seeded sixth, beat top seeded Dover 37-34 on March 9, 2025 for the school's eleventh state title.",
    "In October 2026 he entered the Sanford Athletic Hall of Fame with the 2010-11 team.",
  ],
  // 17-5, 19-4 and 11-11: counted game by game from the MaxPreps lists, one 2026 win that MaxPreps lists twice counted once.
  careerBase: { w: 47, l: 20, through: "2025-26" },
  // One school, so no list of stops: the record and how it was counted stand under the bar on the coach page.
  stops: [],
  hereNote: "Counted game by game from the MaxPreps game lists, with a 2026 win that MaxPreps lists twice counted once, plus this season's finals.",
  milestones: [],
  honors: [
    "State champion as a Sanford player: 2010, 2011, 2012",
    "DSBA Delaware Player of the Year and state tournament MVP: 2012",
    "First team All state: 2012",
    "MAAC Rookie of the Year at Marist: 2013-14",
    "Second Team All-MAAC: 2016 and 2017",
    "State champion as head coach: 2025",
    "Sanford Athletic Hall of Fame, with the 2010-11 team: 2026",
  ],
  timeline: [
    { date: "March 13, 2010", text: "State champion as a player. Sanford 55, Dover 45." },
    { date: "March 12, 2011", text: "A second title, 60-58 over Red Lion Christian on a three at the buzzer." },
    { date: "March 10, 2012", text: "A third straight title. He scores 19 against Newark and is the tournament MVP." },
    { date: "2012", text: "DSBA Delaware Player of the Year. MaxPreps has his senior year at 16.0 points and 5.8 assists a game, and his four seasons at 1,131 points." },
    { date: "2013-14", text: "MAAC Rookie of the Year at Marist." },
    { date: "2017", text: "Finishes at Marist with 1,879 points, after two years on the All-MAAC second team." },
    { date: "2023-24", text: "First season as Sanford head coach: 17-5, and 9-0 in the conference." },
    { date: "March 9, 2025", text: "State champion as head coach. The sixth seed beats top seeded Dover 37-34." },
    { date: "October 2026", text: "Enters the Sanford Athletic Hall of Fame with the 2010-11 team." },
  ],
  photos: [
    { src: "/photos/khallid-hart-marist-pass.jpg", w: 1200, h: 857, alt: "Khallid Hart of Marist throws a pass", caption: "Khallid Hart (5) for Marist, where he scored 1,879 points from 2013 to 2017", who: ["Khallid Hart"], pos: "45% 15%" },
    { src: "/photos/khallid-hart-marist-layup.jpg", w: 1200, h: 857, alt: "Khallid Hart of Marist goes up for a layup against Niagara", caption: "Hart goes to the basket against Niagara", who: ["Khallid Hart"], pos: "48% 20%" },
    { src: "/photos/khallid-hart-marist-bench.jpg", w: 1200, h: 800, alt: "Khallid Hart, seen from behind in his No. 5 Marist jersey, raises a fist toward his teammates", caption: "Hart (5), fist raised, with his Marist teammates", who: ["Khallid Hart"], pos: "50% 20%" },
  ],
};

// Earl Miller is also listed as an assistant by MaxPreps, but a game report names an Earl Miller as a
// Sanford scorer this season, so the name waits for the coach.
export const staff = [
  { name: "Matt Wilson", role: "Assistant Coach", note: "Dean of Students at Sanford. He was on the bench for the 2011 state title." },
  { name: "Sabri Thompson", role: "Coach", note: "Sanford class of 2013 and the 2013 Delaware Player of the Year. A member of the 2010-11 champions.", photo: "/photos/alumni/sabri-thompson.jpg", photoPos: "50% 15%", photoNote: "Thompson at Northwestern State (21). From his Northwestern State roster page." },
  { name: "Tony Washam", role: "Assistant Coach", note: "" },
  { name: "Ron Parker", role: "Assistant Coach", note: "" },
];
export const staffNote = "Staff as listed by MaxPreps and in the school's story of November 30, 2026. The coach confirms the list before launch.";
export const staffPhotos = [];

// Every head coach a source names, oldest first. No coach was found for 1973-74 to 1980-81 or for 1989-90.
// The row of this season's coach stands at the end of last season.
export const coachHistory = [
  { name: "Don Frazier", years: "1972-73", w: 19, l: 0, note: "The one season confirmed: the undefeated team of 1972-73." },
  { name: "Gil Jackson", years: "1981-82 to 1988-89", w: null, l: null, note: "First state title, 1986. Seven straight conference titles, 1983 to 1989. Delaware Basketball Hall of Fame, 2013." },
  { name: "Thom Shumosic", years: "1990-91", w: null, l: null, note: "State champions, 1991." },
  { name: "Stan Waterman", years: "1991-92 to 2020-21", w: 571, l: null, note: "Eight state titles and ten state finals in 30 seasons. The court is named for him." },
  { name: "Tyrone Perry", years: "2021-22 to 2022-23", w: 28, l: 10, note: "Conference champions, 2023." },
  { name: "Khallid Hart", years: "2023-24 to today", w: 47, l: 20, note: "State champions, 2025.", current: true },
];

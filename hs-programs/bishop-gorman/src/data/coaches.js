// COACHES
// Grant Rice is the 2026-27 head coach: the school's team page (opened Dec 24, 2026)
// names him. Career record 620-130 through 2025-26 and 15 state titles are from the NIAA
// Boys Basketball Record Book (updated May 22, 2026). Other facts: Las Vegas Sun,
// Review-Journal, Claremont Courier, US Sports Camps (see research/REPORT.md).

export const headCoach = {
  name: "Grant Rice",
  title: "Head Coach",
  since: "2001",
  // From his coach bio on the Nike Basketball Camp at Bishop Gorman page (ussportscamps.com/coaches/grant-rice).
  photo: "/photos/staff/grant-rice.jpg",
  photoPos: "50% 15%",
  photoNote: "Photo from Coach Rice's Nike Basketball Camp bio.",
  bio: [
    "Grant Rice has coached Bishop Gorman since 2001. He took the job at 26 after one season coaching the Gaels' junior varsity, went 28-6 and won the state championship in his first year, and has not slowed down since: 15 state titles and 620 wins through 2025-26, both Nevada records for a boys basketball coach.",
    "Nine of those titles came in a row, from 2012 to 2020, a state record that matched the national record. He has coached five McDonald's All Americans and four players who went on to the NBA.",
    "Rice grew up in Claremont, California, and played at Claremont High for his father, Lowell Rice. After two years at Chaffey College he finished at UNLV, where he wore No. 30 and was part of the Rebels' 1999 Mountain West championship team.",
    "He launched the Tarkanian Classic, the December tournament that brings national programs to Las Vegas, and served on the NFHS Basketball Rules Committee from 2015 to 2018.",
  ],
  // NIAA record book, through the end of 2025-26. This season is added from the schedule.
  careerBase: { w: 620, l: 130, through: "2025-26" },
  careerSource: "Through 2025-26 from the NIAA record book (updated May 22, 2026), plus this season's finals counted from the schedule.",
  stops: [
    { school: "Bishop Gorman", years: "2001-02 to today", w: 620, l: 130, here: true },
  ],
  milestones: [
    { n: 500, date: "2020-02-20", text: "Win 500: 80-61 over Durango in the Desert Region final." },
    { n: 565, date: "2023-12-30", text: "Win 565, the Nevada record for a boys coach: 67-60 over Bellevue of Washington at the Desert Holiday Classic." },
  ],
  honors: [
    "Most career wins by a boys basketball coach in Nevada (NIAA record book)",
    "Most state championships by a boys basketball coach in Nevada: 15 (NIAA record book)",
    "State champions in his first season, 2001-02, at age 26",
    "Sunset Coach of the Year, shared, 2002",
    "Nine straight state championships, 2012 to 2020",
    "600th career win in 2025",
    "NFHS Basketball Rules Committee, 2015 to 2018",
  ],
};

// The 2026-27 staff as listed on the school's team page.
export const staff = [
  { name: "Mike Wright", role: "Assistant Coach", note: "Bishop Gorman class of 1991. On the boys staff since 2001." },
  { name: "Matt Kromberg", role: "Assistant Coach", note: "" },
  { name: "Travis Rice", role: "Assistant Coach", note: "Bishop Gorman class of 2016. Played at Northern Arizona and Washington." },
  { name: "Bobby Robotham", role: "Assistant Coach", note: "" },
  { name: "Bjorn Berg", role: "Assistant Coach", note: "" },
];

// Head coaches a source names, oldest first. Coaches before 1986 were not found.
export const coachHistory = [
  { name: "Mike Adras", years: "1986-87 to 1990-91", w: null, l: null, note: "State champions, 1988 and 1989." },
  { name: "Jeff Wagonseller", years: "1991-92 to 1999-00", w: null, l: null, note: "Nine seasons. State champions, 1997 and 2000." },
  { name: "Bob Hubbard", years: "2000-01", w: 27, l: 5, note: "State runner up, 2001." },
  { name: "Grant Rice", years: "2001-02 to today", w: 620, l: 130, note: "Fifteen state championships. Record through 2025-26, per the NIAA record book.", current: true },
];
export const coachHistoryNote = "The head coaches of the 1962, 1963, 1978, 1979 and 1984 state champions have not been found in a published source yet.";

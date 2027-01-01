// COACHES. Typed from research/REPORT.md sections 5 and 15 and research/data.json (headCoach, coaches, staff).
// Dawn Karpell is confirmed as the 2026-27 head coach by the school's roster graphic of Dec. 21, 2026.

export const headCoach = {
  name: "Dawn Karpell",
  title: "Head Coach",
  since: "2006-07",
  photo: "",                         // no portrait of her that may be used: the school's graphic below is shown whole
  photoPos: "50% 15%",
  photoNote: "",
  wide: { src: "/photos/coaches/karpell-mcdonalds.jpg", w: 1100, h: 1100, alt: "School graphic congratulating Dawn Karpell on being named East coach of the McDonald's All American Game. She holds a basketball in team gear", caption: "The school's own graphic from January 2025, when Karpell was named head coach of the East for the McDonald's All American Game" },
  homeLine: "St. John Vianney class of 1995. She won the Tournament of Champions twice as a player here and has won it three times as head coach: 2009, 2016 and 2022.",
  bio: [
    "Dawn Karpell played here as Dawn Werner. She won the Tournament of Champions in 1993 and 1995, won three Shore titles, scored 1,142 points and is in the school's Athletic Hall of Fame. Her name is on the 1,000 point banner.",
    "She was a senior captain and team MVP at Sacred Heart University, coached one season at Keansburg and four at Holmdel High School, and came home for the 2006-07 season.",
    "At St. John Vianney her teams have won three Tournament of Champions titles, seven state titles, ten South titles and five Shore Conference Tournament titles. Her 500th win came on Feb. 12, 2023, against Holmdel, the school she coached before this one, and in April 2025 she coached the East in the McDonald's All American Game at Barclays Center, with her old coach Nick Russo and assistant Zoe Pero beside her.",
    "Before games the team reads a poem written by an alumna, as the Trenton Monitor described in 2023.",
  ],
  // The last printed career total is from the middle of a season (542 wins as of Jan. 31, 2025), so
  // no running total is shown. It is in the milestones below with its date.
  careerBase: null,
  // What is printed for her record here, in place of a total added up on this site.
  hereShown: { text: "366-61", label: "At St. John Vianney through March 2021" },
  stops: [
    { school: "Keansburg High School", years: "One season", w: null, l: null },
    { school: "Holmdel High School", years: "Four seasons, to 2005-06", w: null, l: null },
    { school: "St. John Vianney", years: "2006-07 to today", w: null, l: null, here: true },
  ],
  hereNote: "366-61 at St. John Vianney through March 2021, per Shore Sports Network. 542 career wins as of Jan. 31, 2025, per the Trenton Monitor. Nobody has printed a total since, so none is added up here: every season is listed below.",
  milestones: [
    { n: 500, date: "2023-02-12", text: "Career win 500, over Holmdel in the Shore Conference Tournament." },
    { n: 542, date: "2025-01-31", text: "Career wins as printed by the Trenton Monitor when she was named East coach of the McDonald's All American Game." },
  ],
  honors: [
    "Head coach of the East, McDonald's All American Game: 2025",
    "Shore Sports Network Coach of the Year: 2021",
    "Class B North Coach of the Year: 2022",
    "Division Coach of the Year: 2017",
    "Past runner-up for Naismith national coach of the year, per the Trenton Monitor",
    "St. John Vianney Athletic Hall of Fame, as Dawn Werner Karpell",
  ],
  timeline: [
    { date: "1993", text: "Wins the Tournament of Champions as a sophomore, 57-43 over West Side." },
    { date: "1995", text: "Wins it again as a senior, 68-36 over West Milford, and finishes with 1,142 points as Dawn Werner." },
    { date: "2006-07", text: "Comes back to St. John Vianney as head coach after four seasons at Holmdel." },
    { date: "March 2008", text: "First state title as head coach, 59-57 over previously unbeaten Morris Catholic." },
    { date: "March 23, 2009", text: "Tournament of Champions winners, 56-44 over Colts Neck at the Izod Center." },
    { date: "March 21, 2016", text: "Tournament of Champions winners, 65-58 in double overtime over Manasquan, to finish 31-1." },
    { date: "March 2021", text: "Shore Sports Network Coach of the Year after a 14-0 season." },
    { date: "March 20, 2022", text: "Wins the last Tournament of Champions ever played, 72-52 over Rutgers Prep, to finish 32-1." },
    { date: "Feb. 12, 2023", text: "Career win 500, against Holmdel in the Shore Conference Tournament." },
    { date: "April 1, 2025", text: "Head coach of the East in the McDonald's All American Game at Barclays Center." },
  ],
  photos: [
    { src: "/photos/team-2016.jpg", w: 900, h: 675, alt: "The 2015-16 team crowds into a selfie with Coach Karpell in front", caption: "Karpell, front and center, with the 2015-16 team. From the student newspaper's profile of her, February 2016" },
  ],
};

// 2026-27 staff, from the school's roster graphic of Dec. 21, 2026.
export const staff = [
  { name: "Zoe Pero", role: "Assistant Coach", note: "St. John Vianney class of 2016, a senior on the 31-1 Tournament of Champions team. Played at Saint Peter's", photo: "" },
  { name: "Missy Repoli", role: "Assistant Coach", note: "St. John Vianney class of 2011, 1,480 career points, on the 2009 Tournament of Champions team. Played at Colgate", photo: "" },
  { name: "Sarah Karpell", role: "Assistant Coach", note: "St. John Vianney class of 2019. Played at Fordham and Albany. Coached the team that won The Throne in March 2026", photo: "" },
  { name: "Kham Spence", role: "Assistant Coach", note: "", photo: "" },
  { name: "Ava Appolonia", role: "Student Manager", note: "", photo: "" },
];
export const staffNote = "Staff as printed on the school's 2026-27 roster graphic, Dec. 21, 2026. Three of the four assistants played for St. John Vianney.";
export const staffPhotos = [];

// Every head coach a source names, oldest first. Who coached before 1989-90, in 1991-92 to 1993-94
// and in 2005-06 is not on any page that could be read, so those years are not assigned to anyone.
// shown: what to print at the right of the row when there is no full record to add up.
export const coachHistory = [
  { name: "Bill Bulman", years: "1989-90 and 1990-91, more not published", w: null, l: null, shown: "2 state titles", note: "The first two state titles and the 1991 Tournament of Champions. Later an assistant to Nick Russo" },
  { name: "Nick Russo", years: "By 1994-95 to 1997-98, and 2000-01 to 2001-02", w: null, l: null, shown: "2 TOC titles", note: "Tournament of Champions winners in 1995 and 1997, Shore champions in 2002. Dawn Karpell's coach. In the school's Athletic Hall of Fame" },
  { name: "Brad Hagensen", years: "1998-99 to 1999-00", w: null, l: null, shown: "1 TOC title", note: "Won the Tournament of Champions in his first season, 1999" },
  { name: "Bob Ward", years: "2002-03 to 2004-05", w: 66, l: 17, note: "State titles in 2003 and 2005, Shore titles in 2004 and 2005. Record added up from the three seasons" },
  { name: "Dawn Karpell", years: "2006-07 to today", w: null, l: null, shown: "366-61 through March 2021", note: "Three Tournament of Champions titles, seven state titles. 366-61 per Shore Sports Network", current: true },
];

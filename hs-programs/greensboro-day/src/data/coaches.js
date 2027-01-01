// COACHES. Written by _work/convert2.py from research/data.json (headCoach, staff, coaches).
// THE WIN TOTAL. The big number on this site is the last total a source PRINTS: 1,275-336 through
// December 23, 2026 (MaxPreps, in the story on passing Morgan Wootten; GreensboroSports.com reprinted it). That
// total already has the December 23 win over Bartlett in it: the story calls that game win 1,275.
// What has happened since is one plain sentence that lib/program.js writes from the finals on schedule.js,
// so it moves by itself when a result is entered. No number here is added up by hand.
export const headCoach = {
  name: "Freddy Johnson",
  title: "Head Coach and Director of Basketball Operations",
  since: "1977-78",
  photo: "",                        // no picture of the coach may be used (the school's own pictures are off limits here)
  photoPos: "50% 15%",
  photoNote: "",
  photoShort: "",
  wide: null,
  homeLine: "In his 50th season at Greensboro Day, the only school he has ever coached.",
  bio: [
    "Freddy Johnson is in his 50th season as head coach at Greensboro Day School, the only place he has coached. A Greensboro native, he graduated from Grimsley High School in 1972 and Greensboro College in 1977, where he played two years of basketball, and earned a master's degree from North Carolina A&T State University in 1984.",
    "He began as a volunteer with the Greensboro Day team just out of college and was soon named head varsity coach. His first win came on December 13, 1977, 49-48 over North State, in the fourth game of his first season. He credits Mac Morris, the former Page High School coach, as his mentor.",
    "He was the school's athletic director from 1978 to 2022 and has been Director of Basketball Operations for boys and girls, grades 5 to 12, since the fall of 2022. He also coached the girls tennis team to state championships in 1998 and 1999.",
    "On November 24, 2026 the school honored his 50th season on the court before the home game with Davidson Day, and more than 100 former players came back for it. The Bengals won 65-59.",
  ],
  // No careerBase: the kit would then print today's count in big type. The printed total below is the big number.
  careerBase: null,
  printed: { w: 1275, l: 336, through: "2026-12-23", by: "MaxPreps", where: "in its story on the win that passed Morgan Wootten" },
  // What the school printed for the start of this season. The sentence about today shows only while this,
  // plus this season's record, gives the same number as the printed total plus the finals since.
  seasonStart: { w: 1257, l: 335, by: "the school's release of November 16, 2026" },
  stops: [],
  hereNote: "",
  // The all time list for boys coaches, each total as a source prints it, with the day it was printed. No total
  // is shown for a coach who is still active elsewhere. WHICH LIST: the order is the MaxPreps story of December 23,
  // 2026. For Richard Duease MaxPreps prints two totals: 1,293-452 in its coach of the year finalists list of March
  // 2026 (before his last games) and 1,294-454 in its national record book, updated July 1, 2026. The later one is used.
  allTime: {
    asOf: "December 23, 2026",
    rows: [
      { rank: 1, name: "Robert Hughes", school: "Dunbar, Fort Worth, Texas", wins: 1333, note: "Retired in 2005", per: "MaxPreps, Dec. 23, 2026" },
      { rank: 2, name: "Gary McKnight", school: "Mater Dei, Santa Ana, California", wins: null, note: "Still coaching, so his total is not listed here", per: "MaxPreps, Dec. 23, 2026" },
      { rank: 3, name: "Richard Duease", school: "Madison-Ridgeland Academy, Madison, Mississippi", wins: 1294, note: "Retired after 2025-26", per: "the MaxPreps record book, July 1, 2026" },
      { rank: 4, name: "Freddy Johnson", school: "Greensboro Day School", wins: 1275, note: "1,275-336 through December 23, 2026", per: "MaxPreps, Dec. 23, 2026", us: true },
      { rank: 5, name: "Morgan Wootten", school: "DeMatha, Hyattsville, Maryland", wins: 1274, note: "Retired in 2002", per: "MaxPreps, Dec. 23, 2026" },
    ],
    note: "This list follows MaxPreps, in the order of its story of December 23, 2026. Richard Duease is 1,294-454 in its record book, updated July 1, 2026. Its list of March 2026 had him at 1,293-452.",
  },
  // The school's own totals by decade, printed in its release of February 1, 2021. The five rows add up to 1,080-300,
  // the record the Basketball Hall of Fame printed on February 26, 2020, so each decade ends with the season that
  // finished in a year ending in 0.
  byDecade: [
    { decade: "1970s", seasons: 3, record: "27-32" },
    { decade: "1980s", seasons: 10, record: "198-93" },
    { decade: "1990s", seasons: 10, record: "260-82" },
    { decade: "2000s", seasons: 10, record: "291-44" },
    { decade: "2010s", seasons: 10, record: "304-49" },
  ],
  byDecadeNote: "As the school printed it on February 1, 2021. The five rows add up to 1,080-300, the record the Basketball Hall of Fame printed on February 26, 2020, so each decade runs through the season that ended in a year ending in 0.",
  // Every total a source has printed since 2015, oldest first.
  printedTotals: [
    { when: "March 18, 2015", record: "930 wins" },
    { when: "Entering 2017-18", record: "992-283" },
    { when: "End of 2017-18", record: "1,019 wins" },
    { when: "End of 2019-20", record: "1,080-300" },
    { when: "Feb. 1, 2021", record: "1,100-305" },
    { when: "Jan. 11, 2023", record: "1,155-313" },
    { when: "End of 2022-23", record: "1,166-315" },
    { when: "End of 2023-24", record: "1,190-328" },
    { when: "End of 2024-25", record: "1,221-333" },
    { when: "End of 2025-26", record: "1,257-335" },
    { when: "Nov. 16, 2026", record: "1,260-335" },
    { when: "Dec. 23, 2026", record: "1,275-336" },
  ],
  // Milestone wins, from the school's own list (February 1, 2021) and later releases. when is text: some are a season or a month.
  milestones: [
    { n: 1, when: "Dec. 13, 1977", text: "49-48 over North State, fourth game of 1977-78" },
    { n: 100, when: "1984-85", text: "Eighth game of the 1984-85 season" },
    { n: 200, when: "November 1989", text: "77-38 over Oak Ridge Academy, first game of 1989-90" },
    { n: 250, when: "Jan. 17, 1992", text: "59-49 over Ravenscroft" },
    { n: 300, when: "Feb. 7, 1994", text: "110-51 over Woodland Christian" },
    { n: 400, when: "Nov. 28, 1997", text: "62-34 over Cresset, played at Wesleyan" },
    { n: 500, when: "Dec. 29, 2000", text: "55-49 over Dudley in the Little 4 championship game" },
    { n: 600, when: "Feb. 27, 2004", text: "61-42 over Forsyth Country Day in the state playoffs at North Raleigh Christian" },
    { n: 700, when: "Nov. 19, 2007", text: "67-45 over Mt. Zion" },
    { n: 750, when: "February 2009", text: "Over Forsyth Country Day in the state semifinals" },
    { n: 800, when: "Feb. 7, 2011", text: "67-27 over Calvary Baptist" },
    { n: 819, when: "Jan. 7, 2012", text: "87-47 at Providence Day. Passed Harvey Reid of Wilson Fike for the North Carolina record" },
    { n: 900, when: "Nov. 18, 2014", text: "73-30 over Covenant Day" },
    { n: 950, when: "Jan. 12, 2016", text: "Over Wesleyan Christian Academy" },
    { n: 1000, when: "November 2017", text: "Over Vance High School of Charlotte at R.J. Reynolds High School in Winston-Salem. The 20th boys coach in the country to reach 1,000" },
    { n: 1100, when: "Feb. 1, 2021", text: "Over Caldwell Academy at home. The eighth boys coach to reach 1,100" },
    { n: 1200, when: "Dec. 6, 2024", text: "66-65 over Caldwell Academy. The sixth boys coach to reach 1,200" },
    { n: 1275, when: "Dec. 23, 2026", text: "60-50 over Bartlett (Tenn.) in the fifth place game of the City of Palms Classic in Fort Myers, Florida. Passed Morgan Wootten (1,274) for fourth all time" },
  ],
  milestonesNote: "From the school's milestone list of February 1, 2021 and later releases. The day and the score of win 1,000, and the score of win 1,100, differ between sources and are left out.",
  honors: ["Naismith Memorial Basketball Hall of Fame Morgan Wootten Award for Lifetime Achievement in Coaching High School Basketball, 2020", "North Carolina Sports Hall of Fame, class of 2016 (inducted May 6, 2016)", "Guilford County Sports Hall of Fame, 2011", "Greensboro College Athletic Hall of Fame, 2009", "NC Gaters Hall of Fame, 2006", "BallisLife National Coach of the Year, 2017", "USA Today North Carolina Coach of the Year, 2015", "MaxPreps National Coach of the Year finalist, 2026", "No. 32 on the MaxPreps list of the 100 greatest high school coaches of all time (September 2024)", "Charles N. Carter NCISAA Athletic Director Cup, 2015", "Greensboro College Alumni Excellence Award, 2008", "Conference Coach of the Year 24 times, as the school counted in February 2021", "Coached the East in the 2013 McDonald's All-American Game, the 2017 Jordan Brand Classic and the 1997 Capital Classic; seven all-star games in all", "Sports Illustrated Faces in the Crowd, April 2012", "City of Greensboro resolution honoring him, passed by the City Council on September 2, 2025", "The Phenom Hoops Freddy Johnson Showcase is played at Greensboro Day in his name (December 2025 and December 2026)"],
  timeline: [
    { date: "1972", text: "Graduates from Grimsley High School in Greensboro." },
    { date: "1977", text: "Graduates from Greensboro College and takes over the Greensboro Day varsity. First win: December 13, 1977, 49-48 over North State." },
    { date: "1978", text: "Becomes athletic director, a job he holds until 2022." },
    { date: "1984", text: "First conference championship." },
    { date: "December 1987", text: "Wins the Little Four holiday tournament in the program's first try, 57-55 in overtime over Dudley." },
    { date: "1989 and 1990", text: "The first two NCISAA state championships." },
    { date: "1995 and 1996", text: "Back to back state championships. The 1994-95 team wins 35 games." },
    { date: "2000, 2002, 2006", text: "Three more state championships. The 2005-06 team finishes 33-2." },
    { date: "Jan. 7, 2012", text: "Win 819, 87-47 at Providence Day, passes Harvey Reid of Wilson Fike for the most by a North Carolina high school coach." },
    { date: "2013", text: "Coaches the East in the McDonald's All-American Game." },
    { date: "2015", text: "State champions, and the first Greensboro team invited to DICK'S Nationals in New York." },
    { date: "May 6, 2016", text: "Inducted into the North Carolina Sports Hall of Fame." },
    { date: "2017", text: "State champions, a 59-40 win over IMG Academy at DICK'S Nationals, win 1,000 in November, and BallisLife National Coach of the Year." },
    { date: "2018 and 2019", text: "Three state championships in a row." },
    { date: "2020", text: "The Naismith Memorial Basketball Hall of Fame gives him its Morgan Wootten Award for lifetime achievement." },
    { date: "Feb. 1, 2021", text: "Win 1,100, over Caldwell Academy at home." },
    { date: "2023, 2025, 2026", text: "Three state championships in four years, all over Concord Academy. The 2025-26 team goes 36-2, the most wins in school history." },
    { date: "Dec. 6, 2024", text: "Win 1,200, 66-65 over Caldwell Academy. The sixth boys coach to reach it." },
    { date: "Sept. 2, 2025", text: "The Greensboro City Council passes a resolution honoring him." },
    { date: "Nov. 24, 2026", text: "Honored for his 50th season before a 65-59 win over Davidson Day. More than 100 former players come back." },
    { date: "Dec. 23, 2026", text: "Win 1,275, 60-50 over Bartlett of Tennessee at the City of Palms Classic, passes Morgan Wootten for fourth all time." },
  ],
  quotes: [
    { text: "They loved coming to practice. At the end of the year, I literally had to run them out of the gym.", when: "On the 2025-26 team, February 28, 2026" },
  ],
  photos: [],
};

// Assistants as the MaxPreps 2026-27 staff page lists them (roster last updated December 2, 2026). The other
// statisticians on that page are left out: three are students, and nothing says the fourth is not one.
export const staff = [
  { name: "Jonathan Leonard", role: "Assistant Coach" },
  { name: "Robert Johnson", role: "Assistant Coach", note: "Greensboro Day class of 2005." },
  { name: "James Pierson", role: "Assistant Coach" },
  { name: "Collin Smith", role: "Assistant Coach" },
  { name: "Andre Miller", role: "Assistant Coach" },
  { name: "Tyler Scott", role: "Assistant Coach" },
  { name: "Jordan Moody", role: "Assistant Coach", note: "Played for the Bengals. On the all-tournament team at the 2022 HAECO Invitational." },
  { name: "Michael Sumner", role: "Statistician", note: "Assistant Athletic Director for Operations and Sports Information. Greensboro Day class of 2004." },
];
export const staffNote = "Staff as MaxPreps lists it for 2026-27, read January 1, 2027. The school's own staff list for this season could not be read.";
export const staffPhotos = [];

// One head coach since 1977-78. His record is on his own page, as the sources print it.
export const coachHistory = [
  { name: "Freddy Johnson", years: "1977-78 to today", note: "14 state championships, 23 state finals and 32 conference championships.", current: true },
];
export const coachHistoryNote = "Greensboro Day has had one head coach since 1977-78. Who coached the first six varsity seasons, 1971-72 to 1976-77, has not been found.";

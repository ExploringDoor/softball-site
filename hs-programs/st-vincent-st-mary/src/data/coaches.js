// COACHES. Head coach and staff as the school's 2026-27 roster (Nov 30, 2026) and its boys basketball
// page (Dec 2026) list them. Sources for every line are in research/REPORT.md.

export const headCoach = {
  name: "Dru Joyce",
  title: "Head Coach",
  since: "2001-02",
  photo: "/photos/coaches/dru-joyce.jpg",
  photoPos: "50% 10%",
  photoNote: "After win 500, March 3, 2026. School photo.",
  wide: { src: "/photos/500-n22.jpg", w: 1280, h: 1067, alt: "Dru Joyce stands on the court holding a basketball beside a framed green jersey that reads Coach Dru, 500 career wins", caption: "Coach Dru Joyce and the jersey the school gave him for win 500, March 3, 2026", who: ["Dru Joyce"] },
  homeLine: "Head coach since 2001-02. Seven state championships, the 2003 national title, and his name on the court.",
  bio: [
    "Dru Joyce has been the head coach of St. Vincent-St. Mary since the 2001-02 season, after two seasons as an assistant to Keith Dambrot. He has won seven state championships as head coach and was on the staff for two more.",
    "The court in LeBron James Arena has carried his name since July 24, 2022. On March 3, 2026 a 79-45 district semifinal win over Buckeye was the 500th of his career, all of them at St. Vincent-St. Mary.",
    "He is a 1978 graduate of Ohio University and the author of Beyond Championships (2015). His son, Dru Joyce III, played for the 2000, 2001 and 2003 state champions and is the head coach at Duquesne.",
  ],
  // 500 is the school's own number, reached March 3, 2026. The season ended one game later with a loss,
  // so 500 stands at the end of 2025-26. The school has not published a loss total.
  careerBase: { w: 500, l: null, through: "2025-26" },
  stops: [
    { school: "St. Vincent-St. Mary", years: "2001-02 to today", w: 500, l: null, here: true },
  ],
  hereNote: "The win total is the school's own count, 500 on March 3, 2026, plus this season's wins. The school has not published his losses. The season records below are from the OHSAA and MaxPreps, and through 2021-22 their wins add up to three more than the school's count.",
  milestones: [
    { n: 349, date: "2018-12", text: "349-105 with five state titles going into his 18th season, as the school's winter sports program printed it." },
    { n: 441, date: "2022-07-24", text: "441 wins on the day the court was named for him." },
    { n: 500, date: "2026-03-03", text: "A 79-45 win over Buckeye in a district semifinal at LeBron James Arena." },
  ],
  honors: [
    "Division II co-Coach of the Year, Associated Press, 2009",
    "St. Vincent-St. Mary Athletic Hall of Fame, 2018",
    "The court in LeBron James Arena named for him, July 24, 2022",
  ],
  timeline: [
    { date: "1999", text: "Joins Keith Dambrot's staff. The Irish win the state title in each of his two seasons as an assistant." },
    { date: "2001", text: "Becomes head coach. His first team goes 23-4 and plays in the Division II state final." },
    { date: "March 22, 2003", text: "State champions, 40-36 over Archbishop Alter, and USA Today national champions." },
    { date: "March 28, 2009", text: "State champions, 59-53 over Thurgood Marshall." },
    { date: "March 26, 2011", text: "State champions, 57-46 over Thurgood Marshall, after an 11-9 regular season." },
    { date: "March 25, 2017", text: "State champions, 45-30 over Wauseon." },
    { date: "March 24, 2018", text: "State champions, 60-51 over Trotwood-Madison. The eighth title for St. Vincent-St. Mary set the state record." },
    { date: "March 21, 2021", text: "State champions, 72-50 over St. Francis DeSales." },
    { date: "March 20, 2022", text: "A seventh state title as head coach, 63-35 over Gilmour Academy. It is the tenth OHSAA title for St. Vincent-St. Mary." },
    { date: "July 24, 2022", text: "The school names the court in LeBron James Arena for him." },
    { date: "March 3, 2026", text: "Win 500." },
  ],
  photos: [
    { src: "/photos/500-joyce-tall.jpg", w: 800, h: 1200, alt: "Dru Joyce smiles on the court with a basketball under his arm, next to the framed 500 career wins jersey, fans standing in the bleachers behind him", caption: "March 3, 2026, LeBron James Arena", who: ["Dru Joyce"], pos: "50% 30%" },
    { src: "/photos/500-board.jpg", w: 1400, h: 933, alt: "The video board in LeBron James Arena reads St. Vincent-St. Mary boys basketball, 500 wins, congratulations, Dru Joyce", caption: "The video board in LeBron James Arena on the night of win 500" },
    { src: "/photos/500-n23.jpg", w: 1600, h: 1067, alt: "Players and an assistant coach cheer beside Dru Joyce and the framed 500 career wins jersey", caption: "The team and Coach Dru Joyce after win 500, March 3, 2026", who: ["Dru Joyce"] },
  ],
};

export const staff = [
  { name: "Tron Rhoden", role: "Assistant Coach", note: "" },
  { name: "Jon Williams", role: "Assistant Coach", note: "VM17. Started in the 2016 state final and won the 2017 state title" },
  { name: "Joshua Williams", role: "Assistant Coach", note: "VM15. First team All-Ohio in 2015, then played at Akron" },
  { name: "Lunden McDay", role: "Assistant Coach", note: "VM20. Scored 19 in the 2018 state final" },
  { name: "Dewayne Richardson", role: "Junior Varsity Head Coach", note: "VM07" },
  { name: "Malik Wooldridge", role: "Freshman Head Coach", note: "VM17. On the 2016 state final team" },
  { name: "Ashlee Hathaway", role: "Athletic Trainer", note: "" },
  { name: "Josh Rose", role: "Athletic Trainer", note: "" },
  { name: "Mark Hassman", role: "Athletic Director", note: "" },
];
export const staffNote = "Staff as listed on the school's 2026-27 roster of November 30, 2026 and on its boys basketball page.";
export const staffPhotos = [];

// Every head coach a source names. Only the state tournament teams before 1998 name one.
export const coachHistory = [
  { name: "Leo Engler", years: "1928-29, St. Mary High School", w: null, l: null, note: "State champions, Class B, 1929. His other seasons have not been found" },
  { name: "Edward Wentz", years: "1948-49, St. Vincent High School", w: null, l: null, note: "State semifinal, Class A, 1949. His other seasons have not been found. School Athletic Hall of Fame, 1974" },
  { name: "Joe Suboticki", years: "Through 1986-87", w: null, l: null, note: "State champions, Class AA, 1984, and state tournament teams in 1983 and 1987. His first season here has not been found. School Athletic Hall of Fame, 2021" },
  { name: "Keith Dambrot", years: "1998-99 to 2000-01", w: 69, l: 10, note: "State champions in 2000, 27-0, and in 2001" },
  { name: "Dru Joyce", years: "2001-02 to today", w: 500, l: null, note: "Seven state championships and the 2003 national title. Wins as the school counts them", current: true },
];

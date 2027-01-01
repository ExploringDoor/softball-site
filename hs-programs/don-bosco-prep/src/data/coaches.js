// COACHES
// The head coach is this season's coach: the athletics site's basketball page and staff
// directory (read January 1, 2027), Central Jersey Sports Radio (December 10 and 11, 2026),
// NBA.com (December 13, 2026) and Yardbarker (December 23, 2026) all name him.

export const headCoach = {
  name: "Kevin Diverio",
  title: "Head Coach",
  // Used only to count seasons. Central Jersey Sports Radio called 2026-27 his 31st season
  // (December 10, 2026), which makes 1996-97 the first. Dave's Joint wrote "since 1995". The
  // pages print the 31st season in words (sinceLine) and never the year.
  since: "1996-97",
  sinceLine: "In his 31st season as head coach in 2026-27, per Central Jersey Sports Radio.",
  photo: "/photos/coaches/kevin-diverio.jpg",
  photoPos: "50% 20%",
  photoNote: "From the staff directory of Don Bosco Prep athletics.",
  photoShort: "",
  wide: null,
  homeLine: "Don Bosco Prep class of 1986, in his 31st season as head coach. State champions in 2017, 2018 and 2024.",
  bio: [
    "Kevin Diverio graduated from Don Bosco Prep in 1986 and came back to coach the Ironmen.",
    "At Drew University, class of 1990, he started at point guard for three years and finished with 431 assists, a school record for 29 years. His 137 assists in 1988-89 stood as the season record for 11 seasons. He also played three seasons of baseball there. Drew put him in its Athletics Hall of Fame in 2020.",
    "His teams have won the Non-Public A state championship in 2017, 2018 and 2024, the North sectional in 2016, 2017, 2018 and 2024, and the Bergen County Jamboree in 1997, 2002, 2004, 2006, 2007, 2017, 2018, 2023 and 2024. The 2017 state title was the program's first in 47 years.",
    "He coached Ron Harper Jr. and Dylan Harper, the two players whose numbers the school retired in December 2026. In a Yardbarker story that month he called Dylan Harper the \"best player ever to play at Don Bosco\".",
  ],
  // The win totals in print do not agree (section 1 of research/REPORT.md), so there is none
  // here: no career number, no milestone, no bar. noSum also keeps the sum of the seasons
  // listed off the page.
  careerBase: null,
  noSum: true,
  // The big tile on the coach page counts state championships only. State and sectional titles
  // added together would print 7, the number of state championships the whole program has won.
  bigLevel: "state",
  stops: [],
  hereNote: "No career win total is shown here. The totals in print do not agree with each other, so the coach's own count goes in this place.",
  milestones: [],
  honors: [
    "Drew University Athletics Hall of Fame, 2020",
    "Don Bosco Prep Hall of Fame",
    "New Jersey State Coaches Association Hall of Fame",
    "One of four coaches with at least four Bergen County Jamboree titles after the 2006 final, per NorthJerseySports.com",
  ],
  timeline: [
    { date: "1986", text: "Graduates from Don Bosco Prep." },
    { date: "1990", text: "Graduates from Drew University after three years as the starting point guard." },
    { date: "1997", text: "First Bergen County Jamboree title as head coach." },
    { date: "Feb. 20, 2006", text: "Fourth Jamboree title, 60-56 over St. Joseph Regional in the 50th final." },
    { date: "March 10, 2016", text: "First sectional title, 73-53 over Seton Hall Prep." },
    { date: "March 11, 2017", text: "State champions, 69-66 over St. Augustine Prep. The program's first state title since 1970." },
    { date: "March 10, 2018", text: "State champions again, 61-54 over Camden Catholic." },
    { date: "2020", text: "Inducted into the Drew University Athletics Hall of Fame." },
    { date: "March 8, 2024", text: "A third state title, 56-29 over Paul VI at Jersey Mike's Arena." },
    { date: "December 2026", text: "Numbers 24 and 2 go up, the first two basketball numbers the school has retired." },
  ],
  photos: [],
};

// As the basketball page of the school's athletics site lists them. The assistant named Tyrell
// Biggs is listed as an assistant and nothing more: no page says he is the 2005 graduate.
export const staff = [
  { name: "John Foder", role: "Assistant Coach", note: "" },
  { name: "Tyrell Biggs", role: "Assistant Coach", note: "" },
  { name: "John Schlamp", role: "JV Head Coach", note: "" },
  { name: "Jack Saggio", role: "Freshman Head Coach", note: "" },
  { name: "Kevin Corcoran", role: "Assistant Coach", note: "" },
];
export const staffNote = "As listed on the basketball page of the school's athletics site, read January 1, 2027.";
export const staffPhotos = [];

// No head coach before Kevin Diverio was found on a page that could be read, the coaches of
// the 1944, 1966, 1968 and 1970 champions included. A list of one would not be a history,
// so there is none until the school fills it in.
export const coachHistory = [];
export const coachHistoryNote = "";

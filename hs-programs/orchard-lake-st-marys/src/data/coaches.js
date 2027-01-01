// COACHES. From research/data.json (headCoach, staff, coaches). Todd Covert is confirmed as the
// 2026-27 head coach by the school's team page, a school notice of Nov. 9, 2026 and the MHSAA.

export const headCoach = {
  name: "Todd Covert",
  title: "Head Coach",
  since: "2015-16",
  photo: "",                       // no picture of him is published on a page we may use
  photoPos: "50% 15%",
  photoNote: "",
  photoShort: "",
  wide: null,
  homeLine: "St. Mary's class of 1992. An assistant here from 1999, head coach since 2015-16, and Division 1 state champion in 2024.",
  bio: [
    "Todd Covert graduated from St. Mary's in 1992 and from Oakland University in 1996. He joined the varsity staff in 1999 and was George Porritt's assistant until 2015, when he took over the program. This is his 12th season as head coach.",
    "His 2023-24 team went 27-1, won its last 24 games and beat North Farmington 63-52 for the Division 1 state title, the program's fifth and its first in the state's largest class. \"This is a dream come true. It means everything,\" he told the MHSAA after the final.",
    "His teams also reached the Division 1 semifinals in 2023 and 2025 and won the Catholic League in 2020, 2021, 2022, 2024 and 2025.",
  ],
  // No career total: three sources print or add up to three different records, so none is shown.
  careerBase: null,
  // Set here so the coach page does not add his seasons up into a total either (CoachPage.jsx reads it).
  noSum: true,
  stops: [],
  hereNote: "No career total is shown here, because the published sources do not agree on one. Each season is listed below as the state association prints it.",
  // Under his titles on the coach page.
  titlesNote: "League, regional and district titles as his year by year table in the MHSAA's 2025 finals program codes them, with the finals the MHSAA and MaxPreps give. That table also codes a regional title for 2018-19; the results on record show a regional loss at Howell that season, so it is not counted here. 2025-26 added none.",
  milestones: [],
  honors: [],
  timeline: [
    { date: "1992", text: "Graduates from St. Mary's." },
    { date: "1996", text: "Graduates from Oakland University." },
    { date: "1999", text: "Joins the St. Mary's varsity staff as an assistant to George Porritt." },
    { date: "2015", text: "Becomes head coach. His first season is 2015-16." },
    { date: "Feb. 29, 2020", text: "First Catholic League title as head coach, 61-54 over U-D Jesuit. The team finishes 21-1." },
    { date: "March 24, 2023", text: "First trip to the Division 1 semifinals, the program's first since 2006." },
    { date: "March 16, 2024", text: "Division 1 state champions, 63-52 over North Farmington." },
    { date: "Feb. 14, 2025", text: "Catholic League champions again, 58-57 over U-D Jesuit." },
    { date: "March 14, 2025", text: "Back in the Division 1 semifinals." },
  ],
  photos: [],
};

// Assistants and other staff.
export const staff = [
  { name: "Leonard Karschnia", role: "Associate Head Coach", note: "Also on the bench in 2024-25." },
  { name: "Tra'Jan Seay", role: "Assistant Coach", note: "" },
  { name: "Ray Orton", role: "JV Head Coach", note: "" },
  { name: "Torrance Craddieth", role: "Freshman Head Coach", note: "" },
];
export const staffNote = "Staff as named by the school's athletics site (a notice of November 9, 2026 and the department list) and the MaxPreps staff page for 2026-27, read January 1, 2027. The school's team page lists only the head coach, and no staff pictures are published.";
export const staffPhotos = [];

// Every head coach a source ties to a year, oldest first. A record only where a source prints one.
export const coachHistory = [
  { name: "Rev. Andrew Wotta", years: "Coach of the 1933 champions", note: "Other years not found." },
  { name: "Rev. John J. Rakoczy", years: "Years not found", note: "Prep '44." },
  { name: "Bob Shoemaker", years: "Coach of the 1978 and 1982 champions", note: "Other years not found." },
  { name: "George Porritt", years: "1988-89 to 2014-15, with six years away in the mid 1990s", w: 336, l: 180, source: "the MHSAA, August 19, 2015", note: "Class B state champions, 2000." },
  { name: "Todd Covert", years: "2015-16 to today", note: "Division 1 state champions, 2024.", current: true },
];
export const coachHistoryNote = "Only these coaches could be tied to a year. No list of every head coach was found, and the coach of the 1994 finalists is not named in any source read. George Porritt's record is the one the MHSAA printed when he retired from basketball.";

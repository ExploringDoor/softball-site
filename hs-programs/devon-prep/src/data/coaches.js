// COACHES
// Head coach confirmed for 2026-27 by the City of Basketball Love preview of
// Nov. 1, 2026 ("entering his 14th season") and the school's December recaps.
// Bio facts: the school's team page (dpathletics.org) and its camps site.

export const headCoach = {
  name: "Jason Fisher",
  title: "Head Coach",
  since: "2013-14",
  photo: "/photos/coach-fisher.jpg",
  photoPos: "50% 12%",
  // Home page block: his portrait from the school's faculty directory.
  homePhoto: "/photos/staff/fisher.jpg",
  homeLine: "Fourteenth season leading the Tide. Four PIAA state championships in the last five years, and the state's Coach of the Year in his class each time.",
  bio: [
    "Jason Fisher took over the Devon Prep program in the 2013-14 season. The Tide moved into the Philadelphia Catholic League in 2018-19 and have since won four PIAA state championships: Class 3A in 2022 and 2024, Class 4A in 2025 and 2026.",
    "He was named Pennsylvania State Coach of the Year in each of those four seasons, Catholic League Coach of the Year in 2021, and the Daily Local News Head Coach of the Year in 2024 and 2026.",
    "Fisher graduated from Holy Ghost Preparatory School in 1995 and was a four year starter at the University of Scranton, where he scored more than 1,500 points and was inducted into the university's Wall of Fame in 2010. After college he spent a year touring internationally with the Harlem Globetrotters.",
    "He holds a bachelor's degree in education from Scranton and a master's in education from La Salle University, and taught history and economics for 20 years. He is a co-founder of PA Hoops Academy and of the non-profit Leave it Better.",
  ],
  // No career record is published by the school, so the site shows none.
  careerBase: null,
  showRecord: false,
  // Big numbers at the top of his page, each counted from titles.js or the record book.
  statLine: [
    { n: "4", label: "State championships" },
    { n: "4", label: "State Coach of the Year awards" },
  ],
  stops: [],
  milestones: [],
  honors: [
    "Class 4A Coach of the Year: 2024-25, 2025-26",
    "Class 3A Coach of the Year: 2021-22, 2023-24",
    "Catholic League Coach of the Year: 2020-21",
    "Daily Local News Head Coach of the Year: 2024, 2026",
    "University of Scranton Wall of Fame: 2010",
  ],
};

// Assistants as listed on the MaxPreps staff page for 2026-27. Notes and
// portraits for Sauer and Brooks are from the school's faculty directory
// (devonprep.com/faculty), which says Sauer is the JV head coach and a varsity
// assistant. No photo of Erick Duncan was found on the school's sites.
export const staff = [
  { name: "Greg Sauer", role: "Assistant Coach", note: "Also head coach of the JV team. Teaches mathematics at Devon Prep.", photo: "/photos/staff/sauer.jpg" },
  { name: "Erick Duncan", role: "Assistant Coach", note: "" },
  { name: "Bryheem Brooks", role: "Assistant Coach", note: "Teaches fitness and weight training at Devon Prep.", photo: "/photos/staff/brooks.jpg" },
  { name: "Reggie Craft", role: "Statistician", note: "" },
];

// Head coaches found so far, oldest first. No source names a coach before
// 2005-06, and no coach has a published record, so w and l stay null.
export const coachHistory = [
  { name: "Mike Troy", years: "2005-06", w: null, l: null, note: "Listed as head coach by MaxPreps." },
  { name: "Bill Frio", years: "Seven seasons, to 2012-13", w: null, l: null, note: "Devon Prep class of 1974. District 1 Class AA champions in 2011 and 2012." },
  { name: "Jason Fisher", years: "2013-14 to today", w: null, l: null, note: "State champions in 2022, 2024, 2025 and 2026.", current: true },
];

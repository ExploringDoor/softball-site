// THE COACHING TREE: the one section only this program has. Two former Hendricken students won
// back to back NBA championships as head coaches, and the tree starts with the two men whose
// names are on the building. Facts from research/data.json (alumni, coaches, headCoach).
export const treeIntro = "Ray Pepin won Hendricken's first three state titles, then coached Jamal Gomes at Stonehill. Gomes came home and won fifteen. Their players now run benches in the NBA and beyond.";

// The two names on the building.
export const roots = [
  { name: "Ray Pepin", role: "Head coach, 1967-68 to 1983-84", big: "3", bigLabel: "state titles", lines: ["209-61 in league games", "1979, 1981, 1983", "The gymnasium carries his name"] },
  { name: "Jamal Gomes", role: "Class of 1991, head coach since 2000-01", big: "15", bigLabel: "state titles", lines: ["Played for Pepin at Stonehill", "Seven in a row, 2004 to 2010", "The court carries his name"] },
];

// The branches, oldest first. year is the year of the line in big type.
export const branches = [
  { name: "Michael Malone", tie: "Attended Hendricken, 1984 to 1986", year: "2023", what: "NBA champion", where: "Head coach, Denver Nuggets", now: "Head coach at North Carolina since April 2026" },
  { name: "Joe Mazzulla", tie: "Class of 2006, three state titles", year: "2024", what: "NBA champion", where: "Head coach, Boston Celtics", now: "NBA Coach of the Year for 2025-26. Won the NBA Cup on Dec. 11, 2026" },
  { name: "Jimmy Baron", tie: "Class of 2004, state champion", year: "2025", what: "NBA assistant coach", where: "San Antonio Spurs", now: "Joined the Spurs in 2023 as shooting coach" },
  { name: "Justin Mazzulla", tie: "Class of 2017, three state titles", year: "2026", what: "Pro head coach at 27", where: "Ottawa BlackJacks, CEBL", now: "The youngest head coach in league history" },
];
export const treeNote = "Malone attended Hendricken for two years and finished high school elsewhere. Sources are listed with each name on the alumni pages.";

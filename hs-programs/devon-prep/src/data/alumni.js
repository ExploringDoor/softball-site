// ALUMNI: playing now, the all time greats and the school's Wall of Fame.
// College rosters, stat pages and box scores were opened on Dec. 24, 2026.
// Earlier college names come from the school's "College Athletes by Class" pages.

export const alumniAsOf = "2026-12-24";

// Playing in college this season (2026-27 rosters). line is the player's most
// recent game with stats, lineDate its date.
export const college = [
  { name: "Jacen Holloway", classOf: 2023, school: "Army West Point", level: "NCAA Division I", pos: "F", year: "Jr.", line: "5 points, 2 rebounds, 1 assist at Rutgers", lineDate: "2026-12-20", season: "8.5 points and 3.9 rebounds per game through 14 games", url: "https://goarmywestpoint.com/sports/mens-basketball/roster/jacen-holloway/22453", photo: "/photos/alumni/holloway-army.jpg" },
  { name: "Mason Thear", classOf: 2025, school: "Montclair State", level: "NCAA Division III", pos: "G", year: "So.", line: "14 points, 3 assists, 1 rebound vs Maritime College", lineDate: "2026-12-19", season: "12.0 points per game through 10 games", url: "https://montclairathletics.com/sports/mens-basketball/roster/mason-thear/23383", photo: "/photos/alumni/thear.jpg" },
  { name: "Gavin D'Iorio", classOf: 2023, school: "Muhlenberg", level: "NCAA Division III", pos: "F", year: "Sr.", line: "3 points, 1 rebound, 1 assist, 1 block at Lebanon Valley", lineDate: "2026-12-19", season: "4.3 points and 3.7 rebounds per game through 12 games", url: "https://muhlenbergsports.com/sports/mens-basketball/roster", photo: "/photos/alumni/diorio.jpg" },
  { name: "Lucas Orchard", classOf: 2023, school: "Monmouth", level: "NCAA Division I", pos: "G", year: "Jr.", line: "2 points, 1 rebound at Robert Morris", lineDate: "2026-12-13", season: "", url: "", photo: "/photos/alumni/orchard.jpg" },
  { name: "Shane Doyle", classOf: 2025, school: "Catholic University", level: "NCAA Division III", pos: "G", year: "So.", line: "", lineDate: "", season: "2.7 points per game through 6 games, as of Dec. 22", url: "https://catholicathletics.com/sports/mens-basketball/roster", photo: "/photos/alumni/doyle.jpg" },
];

// No professional player was found in any source.
export const pros = [];

// All time greats, oldest first (the order is by class, not a ranking). Every
// honor is from the school's record book or Wall of Fame, or a game story.
export const greatsNote = "Listed oldest first. Honors are from the school's record book and Wall of Fame.";
export const greats = [
  { name: "Joe Donahue", classOf: null, pos: "", honors: ["1,000 points, reached in 1966", "Wall of Fame, 1996"], note: "The earliest name on the school's 1,000 point list, and the first basketball player inducted into the Wall of Fame." },
  { name: "Michael Jordan", classOf: 1990, pos: "", honors: ["620 rebounds, second all time", "1,000 points, reached in 1990", "Wall of Fame, 2008"], note: "" },
  { name: "Chris Turner", classOf: 1996, pos: "", honors: ["1,293 points, second all time", "287 free throws made, first all time", "Wall of Fame, 2006"], note: "Second in career three pointers (128) and field goals (439) as well." },
  { name: "Jeff Hughes", classOf: 2010, pos: "", honors: ["1,135 points, third all time", "165 three pointers and 485 field goals, both first all time", "Wall of Fame, 2017"], note: "Third in career assists with 316." },
  { name: "IV Pettit", classOf: 2022, pos: "Guard", honors: ["1,437 points, first on the school's career list", "Class 3A All-State first team, 2021-22", "All-PCL first team, 2020-21", "State champion, 2022"], note: "Scored 15 points in the 2022 state final." },
  { name: "Lucas Orchard", classOf: 2023, pos: "Guard", honors: ["Class 3A All-State, 2021-22 and 2022-23", "All-PCL, 2021-22 and 2022-23", "160 steals, second all time", "State champion, 2022"], photo: "/photos/alumni/orchard.jpg", note: "Led the Tide with 17 points in the 2022 state final. Now at Monmouth." },
  { name: "Jacen Holloway", classOf: 2023, pos: "Forward", honors: ["Class 3A All-State, 2021-22 and 2022-23", "All-PCL second team, 2022-23", "State champion, 2022"], photo: "/photos/alumni/holloway.jpg", note: "16 points and 12 rebounds in the 2022 state final. Now at Army West Point." },
  { name: "Zane Conlon", classOf: 2025, pos: "Forward", honors: ["Class 4A Player of the Year, 2024-25", "Class 3A All-State first team, 2023-24", "All-PCL first team, 2024-25", "1,000 points, reached in 2025", "State champion, 2022, 2024, 2025"], photo: "/photos/alumni/conlon.jpg", note: "20 points and 8 rebounds in the 2024 state final. Third in career field goals with 425." },
  { name: "Shane Doyle", classOf: 2025, pos: "Guard", honors: ["351 assists, first all time", "186 steals, first all time", "State champion, 2022, 2024, 2025"], photo: "/photos/alumni/doyle.jpg", note: "Scored 15 points in the 2024 state final. Now at Catholic University." },
  { name: "Reece Craft", classOf: 2025, pos: "", honors: ["Class 4A All-State first team, 2024-25", "Class 3A All-State third team, 2023-24", "All-PCL second team, 2024-25", "State champion, 2024, 2025"], photo: "/photos/alumni/craft-reece.jpg", note: "11 points and 14 rebounds in the 2024 state final." },
  { name: "Mason Thear", classOf: 2025, pos: "Guard", honors: ["Class 4A All-State third team, 2024-25", "All-PCL third team, 2024-25", "State champion, 2025"], note: "Led all scorers with 19 points in the 2025 state final. Now at Montclair State.", photo: "/photos/alumni/thear.jpg" },
];

// The school's Wall of Fame: every basketball inductee, from the school's pages
// for each induction year. The pages give a name, a year and a sport.
export const hallName = "Wall of Fame";
// A Wall of Fame member in a picture the program captioned with his name.
export const hallExtra = { src: "/photos/calabrese-2024.jpg", alt: "Jim Calabrese speaks at the 2024 banquet in front of the state champions banner", w: 1135, h: 596, caption: "Jim Calabrese, a Devon Prep basketball alumnus and hall of famer, opens the program banquet under the 2024 state champions banner. Photo from the team's Instagram, April 2024." };
export const hallPhoto = { src: "/photos/wall-of-fame.jpg", alt: "The Devon Prep Wall of Fame: rows of plaques on a navy board", w: 1000, h: 457, caption: "The Wall of Fame at Devon Prep. Photo from the school's site." };
export const hallNote = "Basketball inductees to the Devon Prep Athletics Wall of Fame, as listed by the school.";
const wof = (inducted, names) => names.map((name) => ({ name, role: /\(/.test(name) ? name.replace(/^.*\((.*)\)$/, "$1") : "Basketball", inducted })).map((h) => ({ ...h, name: h.name.replace(/ \(.*\)$/, "") }));
export const hall = [
  ...wof(1996, ["Joe Donahue"]),
  ...wof(1997, ["Bob Alejnikov", "Stephen Bilo", "James Calabrese", "James Dale", "John Graham", "Jeffrey McClafferty", "Tom McGrath", "Edward McKeon", "Stephen Parker", "Robert Rhoades", "Mike \"Stick\" Staub", "Robert Staub", "Stephen Wyzykiewicz"]),
  ...wof(1998, ["Michael Troy"]),
  ...wof(2004, ["Robert Alejnikov", "Matthew Kane (Basketball and baseball)"]),
  ...wof(2005, ["Jerry Kuhlman"]),
  ...wof(2006, ["Christopher Turner"]),
  ...wof(2008, ["Harry DiDonato", "James Donohue", "Thomas Fan", "Frank Giampietro", "James Haarstick", "Bart Hamilton", "Michael Jordan", "Stephen Kazanjian (Basketball and baseball)", "Michael McCormick", "T. Patrick O'Reilly", "Mark Semerjian", "David Sortino"]),
  ...wof(2010, ["Michael Swanick"]),
  ...wof(2017, ["Jeffrey Hughes"]),
  ...wof(2018, ["Doug Kaune (Basketball and tennis)"]),
  ...wof(2019, ["Buzz Breslin"]),
];

// Other alumni who went on to play college basketball, from the school's
// "College Athletes by Class" pages (2019 through 2024).
export const collegeList = [
  { name: "Fred Rullo", classOf: 2019, school: "University of Delaware", photo: "/photos/alumni/rullo.jpg" },
  { name: "Scion Dorsey", classOf: 2020, school: "Gwynedd Mercy University", photo: "/photos/alumni/dorsey.jpg" },
  { name: "Christopher Patton", classOf: 2021, school: "King's College", photo: "/photos/alumni/patton.jpg" },
  { name: "Eamonn Walsh", classOf: 2021, school: "King's College", photo: "/photos/alumni/walsh.jpg" },
  { name: "Allen Cieslak", classOf: 2022, school: "Susquehanna University", photo: "/photos/alumni/cieslak.jpg" },
  { name: "Tyler Scarpulla", classOf: 2023, school: "Immaculata University", photo: "/photos/alumni/scarpulla.jpg" },
  { name: "Ben Costello", classOf: 2024, school: "Washington College", photo: "/photos/alumni/costello.jpg" },
];

// PHOTO CREDITS, shown at the foot of the Next Level page.
// Alumni in pictures the program itself posted with their names or numbers.
export const alumniShots = [
  { src: "/photos/thear-craft-2025.jpg", alt: "Mason Thear and Reece Craft together after a college game", w: 900, h: 1200, caption: "Mason Thear '25 and Reece Craft '25 after playing each other in college, November 2025" },
  { src: "/photos/costello-scarpulla-2025.jpg", alt: "Tyler Scarpulla and Ben Costello in their college uniforms after a game", w: 900, h: 1200, caption: "Tyler Scarpulla '23 and Ben Costello '24 after meeting in college, November 2025" },
  { src: "/photos/holloway-army-board.jpg", alt: "The Army West Point video board introducing No. 10 Jacen Holloway in the starting five", w: 1080, h: 648, caption: "No. 10 Jacen Holloway '23 in Army's starting five, November 2025" },
  { src: "/photos/judge-2025.jpg", alt: "Reece Craft, No. 20, and Zane Conlon, No. 25, leap in front of the student section", w: 1080, h: 720, caption: "No. 20 Reece Craft and No. 25 Zane Conlon against Father Judge, January 2025" },
  { src: "/photos/title-2024-doyle.jpg", alt: "Shane Doyle, No. 5, shouts in celebration", w: 1016, h: 1200, caption: "No. 5 Shane Doyle in the 2024 state quarterfinal" },
];

export const photoCredits = [
  "Jacen Holloway's headshot is from the official Army West Point men's basketball roster page.",
  "The portraits of Zane Conlon, Shane Doyle and Reece Craft are cropped from a post on the program's own Instagram, @devonprepbball, that names each of them. Mason Thear's is cropped from the program's November 2025 post that names him.",
  "Every other alumni portrait is from the College Athletes pages on the school's own site, devonprep.com.",
  "Current player portraits are from the school's athletics site and from the program's own game day posts, matched to the published roster by jersey number.",
  "Coach portraits are from the school's faculty directory. Team and championship photos are from the program's Instagram and from the school's sites, dpathletics.org and devonprep.com.",
];

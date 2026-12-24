// ALUMNI. College rosters and game logs checked Dec. 24, 2026 (college roster pages
// and ESPN game logs). Sources in research/REPORT.md.

export const alumniAsOf = "2026-12-24";

// line: a recent game or the season line, with the date it runs through.
// photo: the official headshot from that college's own roster page, only where the roster ties the
// player to Father Judge and the image host allows the download (see research/REPORT.md, section 18).
export const college = [
  { name: "Kevair Kennedy", photo: "/photos/alumni/kevair-kennedy.jpg", classOf: 2025, school: "Wake Forest", level: "NCAA Division I", pos: "G", year: "So.", line: "24 points, 6 rebounds, 3 assists vs Presbyterian", lineDate: "2026-12-22", season: "18.5 points, 4.8 rebounds, 4.9 assists a game in 14 games. 2026 MAAC Player of the Year and Rookie of the Year at Merrimack", url: "" },
  { name: "Everett Barnes", photo: "/photos/alumni/everett-barnes.jpg", classOf: 2025, school: "Loyola Maryland", level: "NCAA Division I", pos: "F", year: "So.", line: "5 points, 7 rebounds, 2 blocks at High Point", lineDate: "2026-12-22", season: "4.5 rebounds a game in 13 games", url: "" },
  { name: "Ernest Shelton", photo: "/photos/alumni/ernest-shelton.jpg", classOf: null, school: "Boston College", level: "NCAA Division I", pos: "G", year: "Sr.", line: "7.1 points a game in 14 games", lineDate: "2026-12-23", season: "Came to Boston College from Merrimack", url: "" },
  { name: "Derrick Morton-Rivera", photo: "/photos/alumni/derrick-morton-rivera.jpg", classOf: 2026, school: "Temple", level: "NCAA Division I", pos: "G", year: "Fr.", line: "11 points in 16 minutes vs Cheyney", lineDate: "2026-12-09", season: "Four games as a freshman", url: "" },
  { name: "Rocco Westfield", photo: "/photos/alumni/rocco-westfield.jpg", classOf: 2026, school: "Merrimack", level: "NCAA Division I", pos: "G", year: "Fr.", line: "Nine games as a freshman", lineDate: "2026-12-21", season: "", url: "" },
  { name: "Max Moshinski", photo: "/photos/alumni/max-moshinski.jpg", classOf: 2026, school: "Iona", level: "NCAA Division I", pos: "", year: "Fr.", line: "Two games as a freshman", lineDate: "2026-11-08", season: "", url: "" },
  // Named in the program's own post of Nov. 2, 2026, each with his college roster photo; the roster pages
  // (Elizabethtown and Montclair State, read Dec. 24, 2026) list Father Judge as the high school.
  { name: "Anthony Lilly", photo: "/photos/alumni/anthony-lilly.jpg", classOf: null, school: "Elizabethtown", level: "", pos: "F", year: "Jr.", line: "On the 2026-27 Elizabethtown roster", lineDate: "", season: "", url: "" },
  { name: "Dylan Handley", photo: "/photos/alumni/dylan-handley.jpg", classOf: null, school: "Elizabethtown", level: "", pos: "G", year: "So.", line: "On the 2026-27 Elizabethtown roster", lineDate: "", season: "", url: "" },
  { name: "Nick Lilly", photo: "/photos/alumni/nick-lilly.jpg", classOf: 2026, school: "Elizabethtown", level: "", pos: "G", year: "Fr.", line: "On the 2026-27 Elizabethtown roster", lineDate: "", season: "", url: "" },
  { name: "Kevin Beck", photo: "/photos/alumni/kevin-beck.jpg", classOf: null, school: "Montclair State", level: "", pos: "F", year: "So.", line: "On the 2026-27 Montclair State roster", lineDate: "", season: "", url: "" },
];

// Seniors on this season's team whose college choice has been reported by name.
export const committed = [
  { name: "Jeremiah Adedeji", school: "Saint Joseph's" },
  { name: "Nazir Tyler", school: "Holy Cross" },
  { name: "Jamal Hamidu", school: "Lafayette" },
];

// The three seniors at the signing table, from the program's own post of Nov. 14, 2026.
export const signingPhotos = [
  { src: "/photos/more/signing-nov-2026.jpg", w: 1080, h: 1000, alt: "Three seniors sit at the signing table in the Fox Gym under the Catholic League banners", caption: "Three seniors sign Division I letters" },
  { src: "/photos/more/signing-nov-2026-coaches.jpg", w: 1080, h: 1150, alt: "The three seniors at the signing table with six coaches standing behind them", caption: "With the coaches" },
  { src: "/photos/more/signing-nov-2026-team.jpg", w: 1080, h: 1060, alt: "The three seniors at the signing table with their teammates around them", caption: "With the team" },
];

export const pros = [
  { name: "George Sutor", classOf: 1961, league: "ABA", detail: "La Salle, then three ABA seasons: Kentucky Colonels (1967-68), Minnesota Pipers (1968-69), Carolina Cougars and Miami Floridians (1969-70). Also played six seasons in the Eastern league." },
];

export const greats = [
  { name: "George Sutor", classOf: 1961, pos: "Center", honors: ["Markward Award, 1961", "20.3 points a game in league play, still the school best", "First team All-Catholic, 1961", "Three seasons in the ABA"], note: "The 1961 Crusaders went 14-1 in the league behind the Catholic League's player of the year." },
  { name: "Bill Penny", classOf: 1958, pos: "", honors: ["First team All-Catholic, 1957", "Led Judge in scoring in its first two league seasons", "559 league points, fourth in school history"], note: "The first star of the program, on the floor for the first Catholic League game in 1955-56 and the first league final in 1958." },
  { name: "Dan McKendry", classOf: 1958, pos: "", honors: ["First team All-Catholic, 1958", "20 points and 20 rebounds in the 1958 league final"], note: "" },
  { name: "John Andreoli", classOf: 1959, pos: "", honors: ["First team All-Catholic, 1959", "Shared the most votes on the coaches' All-Catholic team", "School Hall of Fame, 2006"], note: "Scored 18 in the one point loss to West Catholic in the 1959 final." },
  { name: "Mike Krawczyk", classOf: 1968, pos: "", honors: ["First team All-Catholic, 1968", "18.7 points a game in league play", "Two 34 point league games in 1968"], note: "The scorer on the 15-1 team that reached the 1968 final." },
  { name: "Al Clancy", classOf: 1975, pos: "", honors: ["First team All-Catholic and leading vote getter, 1975", "Catholic League champion, 1975", "Basketball Hall of Honor, 2022"], note: "Fed Dennis Taylor for the clinching layup in the 48-46 win over Roman Catholic." },
  { name: "Jim \"Mo\" Connolly", classOf: 1976, pos: "", honors: ["First team All-City, 1976", "Leading vote getter, coaches' All-Catholic, 1976", "16 points on 7 for 9 shooting in the 1975 final"], note: "Later the head coach at Archbishop Wood." },
  { name: "Bob Convey", classOf: 1977, pos: "", honors: ["First team All-Catholic, 1977", "Catholic League champion, 1975 and 1977", "586 league points, third in school history"], note: "" },
  { name: "Frank Ciurlino", classOf: 1977, pos: "", honors: ["24 points in the 1977 final, the last six of the game", "Basketball Hall of Honor, 2022"], note: "" },
  { name: "Mike Cummiskey", classOf: 1985, pos: "", honors: ["First team All-Catholic, 1985", "18.3 points a game in league play", "517 league points"], note: "" },
  { name: "Sean Tait", classOf: 1995, pos: "", honors: ["First team All-Catholic and leading vote getter, 1995", "Head coach, 2010 to 2021", "Catholic League Co-Coach of the Year, 2017"], note: "" },
  { name: "Jim Reeves", classOf: 1998, pos: "Forward", honors: ["First team All-City, 1998", "21 points and 10 rebounds in the 1998 final", "17.6 points a game in league play"], note: "Now an assistant coach with the Crusaders." },
  { name: "Mike Pidhirsky", classOf: 1999, pos: "", honors: ["First team All-Catholic, 1999", "Catholic League champion, 1998", "Basketball Hall of Honor, 2022"], note: "" },
  { name: "Marc Rodriguez", classOf: 2017, pos: "", honors: ["The first 1,000 point scorer in school history: 1,260", "First team All-Catholic, 2017", "19.0 points a game in league play"], note: "Held the school scoring record from 2017 until Jan. 30, 2026." },
  { name: "Tom Quarry", classOf: 2018, pos: "", honors: ["39 points vs Conwell-Egan on Feb. 4, 2018, the school record"], note: "" },
  { name: "Nahseer Johnson", classOf: 2021, pos: "", honors: ["1,001 points, the second Crusader to 1,000", "18.1 points a game in league play in 2021"], note: "" },
  { name: "Kevair Kennedy", photo: "/photos/alumni/kevair-kennedy.jpg", classOf: 2025, pos: "Guard", honors: ["29 points in the 2025 state final", "MaxPreps Pennsylvania Player of the Year, 2025", "First team All-Catholic, 2025", "2026 MAAC Player of the Year and Rookie of the Year"], note: "The point guard of the first state champions in school history. Now at Wake Forest." },
  { name: "Derrick Morton-Rivera", photo: "/photos/alumni/derrick-morton-rivera.jpg", classOf: 2026, pos: "Guard", honors: ["All time scoring leader", "First team all-state, 2025", "Two Catholic League titles and a state title"], note: "Passed Marc Rodriguez on Jan. 30, 2026 with a three against Conwell-Egan. Now at Temple." },
];

// The school Hall of Fame covers every field; these members have a basketball tie
// confirmed by a second source. The Hall of Honor is the 6th Man Club's own.
export const hall = [
  { name: "Charles Greenberg", role: "School Hall of Fame. Head coach, 1964 to 1974", inducted: 1998 },
  { name: "John W. Andreoli, Jr. '59", role: "School Hall of Fame. First team All-Catholic, 1959", inducted: 2006 },
  { name: "William D. Fox, Jr.", role: "School Hall of Fame. Head coach, 545 wins", inducted: 2007 },
  { name: "Charles \"Buddy\" Donnelly", role: "School Hall of Fame. The first head coach", inducted: 2008 },
  { name: "William G. Koch '67", role: "School Hall of Fame. Assistant coach since 1979", inducted: 2015 },
  { name: "Frank Ciurlino '77", role: "Basketball Hall of Honor", inducted: 2022 },
  { name: "Al Clancy '75", role: "Basketball Hall of Honor", inducted: 2022 },
  { name: "Francis Gavaghan '78", role: "Basketball Hall of Honor", inducted: 2022 },
  { name: "Charlie Liddell '72", role: "Basketball Hall of Honor", inducted: 2022 },
  { name: "Michael Pidhirsky '99", role: "Basketball Hall of Honor", inducted: 2022 },
  { name: "The 2000-01 team", role: "Basketball Hall of Honor. 13-1, first in the Northern Division", inducted: 2022 },
];

// One line of credit under any list that shows the headshots.
export const alumniPhotoCredit = "Kennedy, Shelton and Morton-Rivera: official 2026-27 roster photos from Wake Forest, Boston College and Temple athletics. Barnes, Beck, Handley and both Lillys: their college roster photos as the program posted them on Nov. 2, 2026, with each name in the caption. Moshinski and Westfield: the program's own signing day post, April 2026.";

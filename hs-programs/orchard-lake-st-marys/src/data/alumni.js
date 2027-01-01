// ALUMNI: playing now, the pros, and the players a visitor expects to find.
// From research/data.json (alumni). Only what a source prints about each one.

// FACES, keyed by the name exactly as the lists below spell it.
export const portraits = {
  "Trey McKenney": { src: "/photos/alumni/trey-mckenney.jpg", pos: "50% 18%", from: "commons", author: "TonyTheTiger", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:20260211_Trey_McKenney_03_(cropped).jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  "Kalin Lucas": { src: "/photos/alumni/kalin-lucas.jpg", pos: "50% 10%", from: "commons", author: "Ryan Schroeder", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Kalin_Lucas_Michigan_State.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
};

// The date the "latest line" column was last checked.
export const alumniAsOf = "2027-01-01";

// Playing in college this season. One former player could be confirmed on a roster.
export const college = [
  { name: "Trey McKenney", classOf: 2025, school: "Michigan", level: "NCAA Division I", pos: "G", year: "So.", line: "16 points, 9 rebounds, 5 assists vs Toledo", lineDate: "2026-12-30", season: "16.6 points, 4.3 rebounds, 2.9 assists a game through Dec. 30. Career high 30 at Rutgers on Dec. 9", url: "" },
];

// Everyone who turned pro in basketball.
export const pros = [
  { name: "Kalin Lucas", classOf: 2007, league: "NBA and overseas", detail: "Michigan State, 2007 to 2011: 1,996 points and the 2009 Big Ten Player of the Year award. One NBA game each for Memphis (2014-15) and Detroit (2018-19). Won the 2011-12 EuroLeague with Olympiacos and played professionally from 2011 to 2024." },
];

// One line under the college list.
export const collegeNote = "Only a player confirmed on a current college roster is listed. The school publishes no list of its alumni in college, so others are missing here until their rosters are found.";

// All time greats: the two career scoring leaders, each with a picture.
export const greats = [
  { name: "Trey McKenney", classOf: 2025, pos: "Guard", honors: ["School record 1,970 points", "Mr. Basketball of Michigan, 2025", "McDonald's All-American, 2025", "AP Division 1 Player of the Year, 2023, 2024 and 2025", "Division 1 state champion, 2024"],
    note: "Scored 32 with 10 rebounds and made all 14 of his free throws in the 2024 state final. As a Michigan freshman he played 40 games, averaged 9.9 points and won the 2026 NCAA title." },
  { name: "Kalin Lucas", classOf: 2007, pos: "Guard", honors: ["1,688 points, the school record until 2024", "One of the Catholic League's 100 Greatest Male Athletes"],
    note: "A senior on the 22-3 team of 2006-07 that won Operation Friendship in overtime." },
];

// From the championship teams and the bench: the players and coaches the box scores and the MHSAA's
// stories name. Shown under the greats, without pictures (none are published).
export const standouts = [
  { name: "Maurice Searight", pos: "No. 3, 2000 champions", honors: ["Class B state champion, 2000"],
    note: "Made 12 of 15 shots for 25 points with nine rebounds and six assists in the 2000 final, after 16 points and 11 rebounds in the semifinal." },
  { name: "Jermaine Gonzales", classOf: 2000, pos: "No. 5, 2000 champions", honors: ["Class B state champion, 2000", "One of the Catholic League's 100 Greatest Male Athletes"],
    note: "Scored 22 in the 2000 semifinal, then nine points and four blocks in the final." },
  { name: "Jonte Jones", pos: "No. 22, 2000 champions", honors: ["Class B state champion, 2000"], note: "Seventeen points in the 2000 final." },
  { name: "Charles Davis", pos: "No. 55, 2000 champions", honors: ["Class B state champion, 2000"], note: "The starting center: 14 rebounds in the 2000 final." },
  { name: "Grant Mason", classOf: 2001, pos: "No. 24, 2000 champions", honors: ["Class B state champion, 2000"], note: "Eight assists in the 2000 final. Later played football in the NFL." },
  { name: "Josh Bourke", pos: "No. 51, 2000 champions", honors: ["Class B state champion, 2000"], note: "On the 2000 championship roster. Later an offensive lineman for the Montreal Alouettes of the CFL." },
  { name: "Chris Howze", pos: "1982 champions", honors: ["Class C state champion, 1982"], note: "Scored 20 when the Eaglets opened the 1982 district by beating top ranked Redford St. Mary 63-55." },
  { name: "Greg Williamson", pos: "1978 champions", honors: ["Class D state champion, 1978"], note: "Sixteen points in the 1978 final." },
  { name: "Evaristo Perez", pos: "1978 champions", honors: ["Class D state champion, 1978"], note: "Fourteen points in the 1978 final." },
  { name: "Sharod Barnes", classOf: 2025, pos: "Guard", honors: ["Division 1 state champion, 2024", "Captain, 2024-25"], note: "Thirteen points as a sophomore in the 2023 semifinal and 11 in the 2024 final. Averaged 11.7 points and 4.2 assists through the 2025 regional and signed with Western Michigan." },
  { name: "Jayden Savoury", classOf: 2025, pos: "Forward", honors: ["Division 1 state champion, 2024"], note: "Fourteen points and eight rebounds in the 2024 semifinal. Averaged 9.4 points and 7.1 rebounds through the 2025 regional and signed with Michigan State for football." },
  { name: "Daniel Smythe", classOf: 2024, pos: "Guard", honors: ["Division 1 state champion, 2024"], note: "Eighteen points on six threes in the 2024 semifinal." },
  { name: "Andrew Smith", classOf: 2024, pos: "No. 21, 2024 champions", honors: ["Division 1 state champion, 2024"], note: "Seven points in the 2024 final, two of his baskets from three." },
  { name: "Isaiah Hines", classOf: 2025, pos: "Guard", honors: ["Division 1 state champion, 2024", "Captain, 2024-25"], note: "Played in the 2024 final and averaged 9.7 points through the 2025 regional." },
  { name: "Todd Covert", classOf: 1992, pos: "Head coach", honors: ["Division 1 state champion as head coach, 2024"], note: "Class of 1992, assistant from 1999, head coach since 2015-16." },
  { name: "Rev. John J. Rakoczy", classOf: 1944, pos: "Athlete and coach", honors: ["Catholic League Hall of Fame as a coach, 1977", "One of the Catholic League's 100 Greatest Male Athletes"],
    note: "Prep '44. His basketball teams won 11 league titles, one Catholic League C-D championship, 11 district trophies and one regional title and reached the state semifinals once. The Old Gym carries his name." },
];

// The school does not publish a basketball hall of fame list.
export const hall = [];

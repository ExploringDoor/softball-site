// ALUMNI: playing now, the pros, the coaches, the all time greats and the halls of fame.
// Every line comes from research/data.json, where each row names its source.

// FACES. Free licensed Commons pictures (pictures.js), official college roster headshots, and the
// head coach's portrait from his own camp site.
import { pics } from "./pictures.js";
const face = (p) => ({ src: p.src, pos: p.pos, from: p.from, url: p.url, author: p.author, license: p.license, licenseUrl: p.licenseUrl });

export const portraits = {
  "Joe Mazzulla": face(pics.mazzulla),
  "Billy Baron": face(pics.baron),
  "Ricky Ledo": face(pics.ledo),
  "Rocco Baldelli": face(pics.baldelli),
  "Michael Malone": face(pics.malone),
  "Justin Mazzulla": { src: "/photos/alumni/justin-mazzulla.jpg", pos: "50% 18%", from: "college", url: "https://gwsports.com/sports/mens-basketball/roster/mazzulla-justin/588" },
  "David Rufful": { src: "/photos/alumni/david-rufful.jpg", pos: "50% 18%", from: "college", url: "https://dartmouthsports.com/sports/mens-basketball/roster/david-rufful/8521" },
  "T.J. Weeks Jr.": { src: "/photos/alumni/tj-weeks.jpg", pos: "50% 18%", from: "college", url: "https://umassathletics.com/sports/mens-basketball/roster/t-j-weeks-jr-/13628" },
  "Jamal Gomes": { src: "/photos/coaches/jamal-gomes.jpg", pos: "50% 12%", from: "school", url: "https://www.besthoopspremierbasketball.com/about" },
};

// The day the college lines were last checked.
export const alumniAsOf = "2026-12-25";

// Playing college basketball in 2026-27.
export const college = [
  { name: "Azmar Abdullah", classOf: 2023, school: "Boston University", level: "NCAA Division I", pos: "", year: "Jr.", line: "5 points, 4 rebounds, 3 assists at UMass Lowell", lineDate: "2026-12-20", season: "10.1 points, 4.0 rebounds and 2.9 assists through 12 games", url: "https://goterriers.com/sports/basketball/roster/abdullah-azmar/26599" },
  { name: "Darius Lopes", classOf: null, school: "Maine", level: "NCAA Division I", pos: "", year: "R-So.", line: "6 points, 2 rebounds, 1 assist vs Merrimack", lineDate: "2026-12-21", season: "10.3 points and 1.9 assists through 15 games", url: "https://goblackbears.com/sports/mens-basketball/roster/darius-lopes/12412", former: "Former Hawk. Finished at Vermont Academy" },
  { name: "Eze Wali", classOf: 2023, school: "West Florida", level: "NCAA Division I", pos: "", year: "Jr.", line: "12 points, 3 rebounds at North Alabama", lineDate: "2026-12-21", season: "5.8 points, 2.3 rebounds and 1.7 assists through 15 games", url: "https://goargos.com/sports/mens-basketball/roster/eze-wali/8914" },
  { name: "Mike Paquette", classOf: 2023, school: "Rhode Island College", level: "NCAA Division III", pos: "", year: "Sr.", line: "", lineDate: "", season: "", url: "https://www.goanchormen.com/sports/mens-basketball/roster/mike-paquette/3232" },
  { name: "Cameron Cross-Chinn", classOf: 2023, school: "Wheaton (Mass.)", level: "NCAA Division III", pos: "F", year: "Jr.", line: "", lineDate: "", season: "", url: "https://wheatoncollegelyons.com/sports/mens-basketball/roster/cameron-cross-chinn/7836" },
  { name: "Jakob Reyes", classOf: 2025, school: "Norwich", level: "NCAA Division III", pos: "G", year: "Fr.", line: "", lineDate: "", season: "", url: "https://norwichathletics.com/sports/mens-basketball/roster" },
];

// Everyone who played for pay, and the Hawks who coach for a living.
export const pros = [
  { name: "Joe Mazzulla", classOf: 2006, league: "NBA head coach", team: "Boston Celtics", detail: "Named head coach on Feb. 16, 2023. Won the 2024 NBA championship, was named NBA Coach of the Year for 2025-26 and won the NBA Cup on Dec. 11, 2026" },
  { name: "Michael Malone", classOf: null, league: "NBA and college head coach", team: "", detail: "Attended Hendricken from 1984 to 1986. Head coach of the Sacramento Kings (2013 to 2014) and the Denver Nuggets (2015 to 2025), where he won the 2023 NBA championship, the first in franchise history. Head coach at North Carolina since April 7, 2026" },
  { name: "Jimmy Baron", classOf: 2004, league: "NBA assistant", team: "San Antonio Spurs", detail: "Played in Turkey, Spain, Russia, Italy, Belgium, Lithuania and France from 2009 to 2020 and won the EuroCup in 2013. Joined the Spurs in 2023 as shooting coach, assistant coach since Aug. 18, 2025" },
  { name: "Justin Mazzulla", classOf: 2017, league: "Pro head coach", team: "Ottawa BlackJacks (CEBL)", detail: "Hired on Jan. 22, 2026 as the youngest head coach in league history, at 27. Played at George Washington and Vermont" },
  { name: "Ricky Ledo", classOf: null, league: "NBA", team: "", detail: "Played two years at Hendricken. The 43rd pick in the 2013 NBA draft, 28 NBA games with Dallas and New York, then overseas. Turkish league scoring champion in 2016-17" },
  { name: "Billy Baron", classOf: 2009, league: "Overseas", team: "", detail: "Ten pro seasons, 2014 to 2024, with Rytas, Charleroi, Murcia, Eskisehir, Crvena zvezda, Zenit and Olimpia Milano. ABA League Finals MVP in 2019 and AmeriCup gold medalist in 2017. Retired in October 2024" },
  { name: "T.J. Weeks Jr.", classOf: 2018, league: "G League draft pick", team: "", detail: "The 49th pick in the 2025 NBA G League draft. He was on the Wisconsin Herd's training camp roster in October 2025. Played at Massachusetts and Rider" },
  { name: "Jamal Gomes", classOf: 1991, league: "Overseas", team: "", detail: "Played professionally in Ireland after Stonehill College. Now the head coach" },
  { name: "Daniel Flaherty Jr.", classOf: 2015, league: "Overseas", team: "", detail: "Signed his first pro contract in Toulouse, France, for 2023-24, after Emmanuel, Becker and a season at Cardiff Met in Wales" },
  { name: "Rocco Baldelli", classOf: 2000, league: "Major League Baseball", team: "", detail: "Second team All State in basketball in 1999 and the school's outstanding senior athlete in 2000, then straight to pro baseball" },
];

// Hawks who went on to play in college and have finished. asOf says how old the line is.
export const collegePast = [
  { name: "Sebastian Thomas", classOf: 2021, school: "Rhode Island, Albany, Rhode Island", level: "NCAA Division I", note: "America East scoring title at Albany in 2023-24 (19.6). Third team All-Atlantic 10 and captain at Rhode Island in 2024-25: 17.2 points, with league highs of 6.0 assists and 2.2 steals" },
  { name: "T.J. Weeks Jr.", classOf: 2018, school: "Massachusetts, Rider", level: "NCAA Division I", note: "152 career threes at UMass. Second team All-MAAC at Rider in 2024-25, 14.3 points a game" },
  { name: "Billy Baron", classOf: 2009, school: "Virginia, Rhode Island, Canisius", level: "NCAA Division I", note: "2014 MAAC Player of the Year and AP All-America honorable mention. 1,405 points in two seasons at Canisius" },
  { name: "Jimmy Baron", classOf: 2004, school: "Rhode Island", level: "NCAA Division I", note: "First team All-Atlantic 10 in 2009 and the league's career leader in three pointers made" },
  { name: "Joe Mazzulla", classOf: 2006, school: "West Virginia", level: "NCAA Division I", note: "Reached the 2010 Final Four" },
  { name: "Justin Mazzulla", classOf: 2017, school: "George Washington, Vermont", level: "NCAA Division I", note: "" },
  { name: "David Rufful", classOf: 2007, school: "Dartmouth", level: "NCAA Division I", note: "2008 to 2012" },
  { name: "D.J. Munir", classOf: 1999, school: "Stony Brook", level: "NCAA Division I", note: "1,590 career points, fourth on Stony Brook's list when he finished. Second team all conference three years running" },
  { name: "Rory Temkin", classOf: null, school: "Rhode Island", level: "NCAA Division I", note: "Walked on, 2014 to 2016" },
  { name: "Helio Sousa Erazo", classOf: null, school: "Stonehill", level: "NCAA Division I", note: "Two games in 2022-23" },
  { name: "Jamal Gomes", classOf: 1991, school: "Stonehill", level: "NCAA Division II", note: "Captain. 1,082 points, 357 assists and 150 steals in 109 games. Stonehill Hall of Fame, 2019" },
  { name: "Brendan Degnan", classOf: 2008, school: "Wheaton (Mass.)", level: "NCAA Division III", note: "All-NEWMAC in 2009-10" },
  { name: "Bobby Fiorito", classOf: 2019, school: "Johnson and Wales", level: "NCAA Division III", note: "On the 2021-22 roster" },
  { name: "Ira Lough", classOf: 2015, school: "Emmanuel", level: "NCAA Division III", note: "Captain and first team all conference" },
  { name: "Daniel Flaherty Jr.", classOf: 2015, school: "Emmanuel, Becker", level: "NCAA Division III", note: "142 points and 69 rebounds in 26 games for Emmanuel in 2019-20" },
  { name: "Kyle Henseler", classOf: 2016, school: "Wentworth", level: "NCAA Division III", note: "Listed by the school in January 2021" },
  { name: "Dimitri Rosa", classOf: 2016, school: "Regis (Mass.)", level: "NCAA Division III", note: "Listed by the school in January 2021" },
  { name: "Sam Cunha", classOf: 2021, school: "Community College of Rhode Island, Rhode Island College", level: "NCAA Division III", note: "Eight games for Rhode Island College in 2022-23" },
  { name: "Sebastian Basilio", classOf: 2020, school: "Community College of Rhode Island", level: "Junior college", note: "Listed by the school in January 2021" },
];
// Hawks in another college sport this school year.
export const otherSports = [
  { name: "David Lynch", classOf: 2022, school: "Holy Cross", sport: "Football", note: "Junior quarterback, No. 16, on the 2026 roster. First team All State guard in 2021 and 2022" },
  { name: "Jason Onye", classOf: 2021, school: "Notre Dame", sport: "Football", note: "Defensive lineman, No. 47, on the 2026 roster. On the Hendricken varsity from 2018-19 to 2020-21" },
];

// All time greats, in class order.
export const greats = [
  { name: "Frank Bradley", classOf: null, pos: "", honors: ["47 points in a game, Feb. 8, 1972", "All State second team, 1972"], note: "His 47 against Cranston East stood alone as the school record for 51 years." },
  { name: "Jamal Gomes", classOf: 1991, pos: "", honors: ["652 points in 1990-91, the school season record", "Gatorade Rhode Island Player of the Year, 1991", "Converse High School All-American, 1991", "State champion as a player, 1989", "1,000 point club"], note: "Won a state title as a player, set the season scoring record, then came home and won fifteen more titles as head coach." },
  { name: "D.J. Munir", classOf: 1999, pos: "", honors: ["All State first team, 1999"], note: "Went on to score 1,590 points at Stony Brook." },
  { name: "Jimmy Baron", classOf: 2004, pos: "", honors: ["State champion, 2004", "Quarter century All State team, 1999-2000 to 2024-25", "Hendricken Athletic Hall of Fame, 2024"], note: "Led the 2004 team that started the run of seven straight state titles." },
  { name: "Joe Mazzulla", classOf: 2006, pos: "Guard", honors: ["Three state titles as the point guard", "Gatorade Rhode Island Player of the Year, 2005 and 2006", "Outstanding senior athlete, 2006", "Quarter century All State team", "1,000 point club"], note: "Made the winning shot in the 2006 state final, 71-69 over Cranston West, in his last high school game. He wore No. 21." },
  { name: "David Rufful", classOf: 2007, pos: "", honors: ["Four state titles in four years", "Division I Player of the Year, 2006 and 2007", "State tournament MVP, 2007", "Academic All State, 2006", "1,000 point club"], note: "Had 19 points and 12 rebounds in the 2007 final. His Dartmouth bio says he is the only person in Rhode Island to win four state titles in both basketball and volleyball." },
  { name: "Brendan Degnan", classOf: 2008, pos: "Guard", honors: ["All State first team, 2008", "State all tournament team, 2008", "1,000 point club"], note: "Scored 15 in the 2007 state final and 16 in the 2008 final." },
  { name: "Billy Baron", classOf: 2009, pos: "", honors: ["Three state titles", "State tournament MVP, 2009", "Player of the Game, 2008 state final", "Quarter century All State team", "1,000 point club", "Hendricken Athletic Hall of Fame, 2024"], note: "Averaged 24.1 points, 8.0 rebounds and 6.0 assists as a senior. Scored 26 in the 2008 final and 25 in the 2009 final." },
  { name: "Justin Mazzulla", classOf: 2017, pos: "", honors: ["Three state titles: 2014, 2016, 2017", "Gatorade Rhode Island Player of the Year, 2016", "State tournament MVP, 2016", "All State first team, 2017", "1,000 point club"], note: "Averaged 15.8 points, 10.6 rebounds and 3.0 assists as a junior." },
  { name: "T.J. Weeks Jr.", classOf: 2018, pos: "", honors: ["State titles in 2017 and 2018", "USA Today All-USA Rhode Island first team, 2018", "1,000 point club"], note: "Scored 20 in the 2018 final after 20 points, 11 rebounds and 5 blocks in the 2017 final. Averaged 23 points, 10.7 rebounds and 2.2 blocks as a senior." },
  { name: "Bobby Fiorito", classOf: 2019, pos: "", honors: ["Player of the Game, 2017 state final", "All State first team, 2019"], note: "Scored 21 in the 2017 final, 16 of them after halftime, and 12 in the 2018 final." },
  { name: "Sebastian Thomas", classOf: 2021, pos: "", honors: ["Providence Journal Player of the Year, 2020", "All State first team, 2020"], note: "Averaged 23.5 points in 2019-20 and scored 32 in the 2020 Division I final, 17 of them in the last 3:28." },
  { name: "David Lynch", classOf: 2022, pos: "Guard", honors: ["All State first team, 2021 and 2022", "State titles in 2021 and 2022"], note: "His three in the final minute forced overtime in the 2022 final. Had 26 points, 12 rebounds and 5 assists against North Kingstown on Jan. 25, 2021." },
  { name: "Azmar Abdullah", classOf: 2023, pos: "", honors: ["47 points in a game, tying the school record", "10 three pointers in a game, on 11 tries", "Gatorade Rhode Island Player of the Year, 2023", "Coaches association Player of the Year, 2023", "1,000 point club"], note: "Averaged 22.8 points, 3.8 rebounds, 5.6 assists and 1.8 steals as a senior. Scored 15 in the 2023 final and 23 in the semifinal." },
  { name: "Eze Wali", classOf: 2023, pos: "", honors: ["Three state titles", "All State first team, 2022 and 2023", "1,000 point club"], note: "His three at the buzzer beat La Salle 69-66 in the 2022 state semifinal. Averaged 18 points and 5 rebounds in 2021-22." },
];

// Halls of fame. The school's list is as it stood in March 2018, plus the class of 2024.
export const hall = [
  { name: "Ray Pepin", role: "Head coach, 1967-68 to 1983-84. Coaches association Hall of Fame, also Rhode Island College (1992) and Stonehill (2005)", inducted: 1988 },
  { name: "Steve Ceseretti", role: "Head coach, 1984-85 to 1999-2000. Coaches association Hall of Fame and the school's Athletic Hall of Fame", inducted: 2007 },
  { name: "Jamal Gomes", role: "Class of 1991. Hendricken Athletic Hall of Fame, also Stonehill (2019)", inducted: 2012 },
  { name: "Jimmy Baron", role: "Class of 2004. Hendricken Athletic Hall of Fame", inducted: 2024 },
  { name: "Billy Baron", role: "Class of 2009. Hendricken Athletic Hall of Fame", inducted: 2024 },
  { name: "Rocco Baldelli", role: "Class of 2000. Hendricken Athletic Hall of Fame" },
  { name: "John Jackson", role: "Class of 1971. Hendricken Athletic Hall of Fame" },
  { name: "Gerry Habershaw", role: "Class of 1983. Hendricken Athletic Hall of Fame" },
  { name: "Raymond Williams", role: "Class of 1983. Hendricken Athletic Hall of Fame" },
  { name: "Steve Williams", role: "Class of 1984. Hendricken Athletic Hall of Fame" },
  { name: "Todd Mascena", role: "Class of 1988. Hendricken Athletic Hall of Fame" },
  { name: "The 1978-79 team", role: "22-0 in the league, state and New England champions. Legends Award" },
];

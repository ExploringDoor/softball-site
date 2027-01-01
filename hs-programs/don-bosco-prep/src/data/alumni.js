// ALUMNI: playing now, the pros, and the players a visitor expects to find.
// Every line is from the player's NBA.com page or his college's athletics site, read January 1, 2027.
// Players who finished high school somewhere else are left out.

// FACES. Keyed by the name exactly as the lists below spell it.
export const portraits = {
  "Dylan Harper": { src: "/photos/alumni/dylan-harper.jpg", pos: "50% 12%", from: "commons", author: "Petsbikes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Dylan_Harper_in_2026_(cropped).jpg" },
  "Ron Harper Jr.": { src: "/photos/alumni/ron-harper-jr.jpg", pos: "50% 8%", from: "commons", author: "All-Pro Reels", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", url: "https://commons.wikimedia.org/wiki/File:Ron_Harper_Jr_2.jpg" },
  "Brady Loughlin": { src: "/photos/alumni/brady-loughlin.jpg", pos: "50% 15%", from: "college", url: "https://brownbears.com/sports/mens-basketball/roster/brady-loughlin/24096" },
  "Malik Sheppard": { src: "/photos/alumni/malik-sheppard.jpg", pos: "50% 15%", from: "college", url: "https://sacredheartpioneers.com/sports/mens-basketball/roster/malik-sheppard/18732" },
};

// The date the "latest line" column was last checked.
export const alumniAsOf = "2027-01-01";

// Playing in college in 2026-27. line: the latest box score line found, lineDate: that game.
export const college = [
  { name: "Isaiah Brown", classOf: 2024, school: "Howard", level: "NCAA Division I", pos: "G", year: "Jr.", line: "9 points, 8 assists vs Bowie State", lineDate: "2026-12-31", season: "6.2 points a game and 47 assists in 15 games", url: "https://hubison.com/sports/mens-basketball/roster/isaiah-brown/9592" },
  { name: "William Mensah", classOf: 2024, school: "Salve Regina", level: "NCAA Division III", pos: "F", year: "Jr.", line: "11 points, 3 rebounds vs Roger Williams", lineDate: "2026-12-31", season: "6.4 points and 4.6 rebounds a game in 9 games", url: "https://salveathletics.com/sports/mens-basketball/roster" },
  { name: "Marc Herasme", classOf: 2024, school: "Drew", level: "NCAA Division III", pos: "G", year: "Jr.", line: "1 rebound, 1 steal vs St. Joseph's (Long Island)", lineDate: "2026-12-30", season: "5.5 points a game in 11 games", url: "https://drewrangers.com/sports/mens-basketball/roster/marc-herasme/10005" },
  { name: "Noah Barnett", classOf: 2023, school: "Vermont", level: "NCAA Division I", pos: "F", year: "Sr.", line: "2 points, 1 block vs Western New England", lineDate: "2026-12-29", season: "7.8 points and 3.8 rebounds a game in 16 starts", url: "https://uvmathletics.com/sports/mens-basketball/roster/noah-barnett/12329" },
  { name: "Brady Loughlin", classOf: 2025, school: "Brown", level: "NCAA Division I", pos: "G", year: "So.", line: "6 points, 2 rebounds, 2 steals vs Maine", lineDate: "2026-12-29", season: "6.9 points and 3.7 rebounds a game in 14 games", url: "https://brownbears.com/sports/mens-basketball/roster/brady-loughlin/24096" },
  { name: "JP Skoric", classOf: 2026, school: "Merrimack", level: "NCAA Division I", pos: "F", year: "Fr.", line: "1 rebound, 1 steal at Michigan State", lineDate: "2026-12-12", season: "2.1 points a game in 12 games", url: "https://merrimackathletics.com/sports/mens-basketball/roster/jp-skoric/15591" },
  { name: "Malik Sheppard", classOf: 2024, school: "Sacred Heart", level: "NCAA Division I", pos: "G", year: "Jr.", line: "", lineDate: "", note: "On the 2026-27 roster. Two games so far", season: "", url: "https://sacredheartpioneers.com/sports/mens-basketball/roster/malik-sheppard/18732" },
];

// The pros.
export const pros = [
  { name: "Dylan Harper", classOf: 2024, league: "NBA", team: "San Antonio Spurs", detail: "Second pick of the 2025 NBA draft after one season at Rutgers. Averaging 18.6 points, 5.0 rebounds and 4.9 assists in 2026-27, per NBA.com on January 1, 2027", line: "6 points, 6 rebounds, 7 assists at Charlotte", lineDate: "2026-12-31", url: "https://www.nba.com/player/1642844/dylan-harper" },
  { name: "Ron Harper Jr.", classOf: 2018, league: "NBA", team: "Boston Celtics", detail: "Four seasons at Rutgers, then signed as an undrafted player in 2022. Won the 2026 NBA Cup with Boston", url: "https://www.nba.com/player/1631199/ron-harper-jr" },
];

// All time greats: honors as the official college bios print them.
export const greats = [
  { name: "Dylan Harper", classOf: 2024, pos: "Guard",
    honors: ["McDonald's All-American, Co-MVP of the game", "MaxPreps National Player of the Year", "Morgan Wootten National Player of the Year", "Jordan Brand Classic MVP", "Gatorade New Jersey Player of the Year", "State champion, 2024"],
    note: "The program's scoring leader, per Yardbarker. He had 26 points, 9 rebounds and 4 assists in the 2024 state final. His No. 2 was retired on December 22, 2026" },
  { name: "Ron Harper Jr.", classOf: 2018, pos: "Guard and forward",
    honors: ["North Jersey Player of the Year, 2018", "First team All-State, NJHoops.com", "State champion, 2017 and 2018"],
    note: "Averaged 20.8 points as a senior and scored 31 in the 2018 Tournament of Champions final, per his Rutgers bio. His No. 24, retired on December 12, 2026, was the first basketball number the school retired" },
  { name: "Marcellus Earlington", classOf: 2018, pos: "Guard and forward",
    honors: ["All-State twice, first team as a junior", "State champion, 2017 and 2018"],
    note: "Averaged 19 points and 11 rebounds as a senior and had 24 points and 12 rebounds in a Non-Public A final, per his St. John's bio, which counts 58 wins and 5 losses in his last two seasons. Played at St. John's" },
  { name: "Paul Jorgensen", classOf: 2014, pos: "Guard",
    honors: ["North Jersey Player of the Year, 2014", "Second team All-State, The Star-Ledger", "MVP of the NJSCA North-South senior all-star game", "1,000 career points"],
    note: "Averaged 17.8 points, 5.0 rebounds and 3.5 assists as a senior, per his Butler bio. Played at George Washington and at Butler, where he was the BIG EAST Sixth Man of the Year in 2018-19" },
  { name: "Tyrell Biggs", classOf: 2005, pos: "Forward",
    honors: ["First team AP All-State, 2005", "Second team AP All-State, 2004"],
    note: "Averaged 25.0 points as a senior and scored 39 in a game against Eastside, per his Pitt bio. Played four seasons at Pittsburgh" },
  { name: "Matt Herasme", classOf: 2018, pos: "Guard",
    honors: ["State champion, 2017 and 2018"],
    note: "Played in two Tournament of Champions finals with the Ironmen, then at Marist and New Hampshire" },
];

// No hall of fame list for the program was found.
export const hall = [];

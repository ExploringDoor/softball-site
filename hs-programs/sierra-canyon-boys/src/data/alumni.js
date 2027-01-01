// ALUMNI: playing in college now, the pros, and the players a visitor expects to find.
// From research/data.json (alumni[]), read January 1, 2027. Each person is listed as a player only: class, honors,
// college, pro team. Alumni marked holdBack in the research are not on this site.

// FACES. College: official 2026-27 roster headshots, each from a roster that names Sierra Canyon. Commons: free licensed
// photos, author and license as the file page states them.
export const portraits = {
  "Maximo Adams": { src: "/photos/alumni/maximo-adams.jpg", pos: "50% 12%", from: "college", url: "https://goheels.com/sports/mens-basketball/roster" },
  "Bryce James": { src: "/photos/alumni/bryce-james.jpg", pos: "50% 12%", from: "college", url: "https://arizonawildcats.com/sports/mens-basketball/roster" },
  "Justin Pippen": { src: "/photos/alumni/justin-pippen.jpg", pos: "50% 20%", from: "college", url: "https://ohiostatebuckeyes.com/sports/mens-basketball/roster" },
  "Brandon McCoy Jr.": { src: "/photos/alumni/brandon-mccoy-jr.jpg", pos: "50% 15%", from: "college", url: "https://mgoblue.com/sports/mens-basketball/roster" },
  "Isaiah Elohim": { src: "/photos/alumni/isaiah-elohim.jpg", pos: "50% 12%", from: "college", url: "https://hokiesports.com/sports/mens-basketball/roster/player/isaiah-elohim" },
  "Ashton Hardaway": { src: "/photos/alumni/ashton-hardaway.jpg", pos: "50% 12%", from: "college", url: "https://goccusports.com/sports/mens-basketball/roster" },
  "Gavin Hightower": { src: "/photos/alumni/gavin-hightower.jpg", pos: "50% 15%", from: "college", url: "https://friars.com/sports/mens-basketball/roster" },
  "Brannon Martinsen": { src: "/photos/alumni/brannon-martinsen.jpg", pos: "50% 15%", from: "college", url: "https://usdtoreros.com/sports/mens-basketball/roster" },
  /*COMMONS*/
  "Marvin Bagley III": {src: "/photos/alumni/marvin-bagley-iii.jpg", pos: "45% 12%", from: "commons", author: "All-Pro Reels", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Marvin_Bagley_III_2025_Washington_Wizards_Media_Day.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"},
  "Remy Martin": {src: "/photos/alumni/remy-martin.jpg", pos: "62% 18%", from: "commons", author: "Ron Sellers", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Remy_Martin_Arizona_State_2.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0/"},
  "Duane Washington Jr.": {src: "/photos/alumni/duane-washington-jr.jpg", pos: "40% 18%", from: "commons", author: "Sandro Halank", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2026-11-22_ALBA_Berlin_gegen_FC_Bayern_M%C3%BCnchen_(Basketball-Bundesliga_2026-27)_by_Sandro_Halank%E2%80%93044.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"},
  "Scotty Pippen Jr.": {src: "/photos/alumni/scotty-pippen-jr.jpg", pos: "50% 12%", from: "commons", author: "Gamecock Central (photo by Katie Dugan)", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Scotty_Pippen_Jr_Vanderbilt_(cropped).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0/"},
  "Bronny James": {src: "/photos/alumni/bronny-james.jpg", pos: "50% 12%", from: "commons", author: "Erik Drost", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Bronny_James_Jr._(55095342116)_(cropped).jpg", licenseUrl: "https://creativecommons.org/licenses/by/4.0/"},
};

export const alumniAsOf = "2027-01-01";

const D1 = "NCAA Division I";
export const college = [
  { name: "Maximo Adams", classOf: 2026, school: "North Carolina", level: D1, pos: "F", year: "Fr.", line: "23 points, 16 rebounds vs California", lineDate: "2026-12-30", season: "11.6 points, 7.5 rebounds per game", url: "https://goheels.com/sports/mens-basketball/roster" },
  { name: "Justin Pippen", classOf: 2024, school: "Ohio State", level: D1, pos: "G", year: "Jr.", line: "14 points, 8 assists, 6 steals vs Oregon", lineDate: "2026-12-30", season: "11.4 points, 4.9 assists per game", url: "https://ohiostatebuckeyes.com/sports/mens-basketball/roster" },
  { name: "Bryce Cofield", classOf: 2025, school: "Cal State Bakersfield", level: D1, pos: "G", year: "So.", line: "16 points, 4 rebounds at Utah Valley", lineDate: "2026-12-31", season: "13.4 points, 5.9 rebounds per game", url: "https://gorunners.com/sports/mens-basketball/roster" },
  { name: "Isaiah Elohim", classOf: 2024, school: "Virginia Tech", level: D1, pos: "G", year: "Jr.", line: "8 points, 3 rebounds vs Louisville", lineDate: "2026-12-30", season: "11.1 points per game", url: "https://hokiesports.com/sports/mens-basketball/roster/player/isaiah-elohim" },
  { name: "Gavin Hightower", classOf: 2025, school: "Providence", level: D1, pos: "G", year: "So.", line: "6 points, 2 rebounds, 2 assists at Villanova", lineDate: "2026-12-22", season: "3.6 points, 2.0 assists per game", url: "https://friars.com/sports/mens-basketball/roster" },
  { name: "Brannon Martinsen", classOf: 2026, school: "San Diego", level: D1, pos: "W", year: "Fr.", line: "4 points vs Cal State Bakersfield", lineDate: "2026-12-22", season: "2.2 points per game", url: "https://usdtoreros.com/sports/mens-basketball/roster" },
  { name: "Bryce James", classOf: 2025, school: "Arizona", level: D1, pos: "G", year: "So.", line: "3 points, 2 rebounds, 2 assists vs Incarnate Word", lineDate: "2026-12-28", season: "2.8 points per game", url: "https://arizonawildcats.com/sports/mens-basketball/roster" },
  { name: "Ashton Hardaway", school: "Coastal Carolina", level: D1, pos: "F", year: "Sr.", line: "", lineDate: "", season: "1.6 points in 12 games", url: "https://goccusports.com/sports/mens-basketball/roster" },
  { name: "Brandon McCoy Jr.", classOf: 2026, school: "Michigan", level: D1, pos: "G", year: "Fr.", line: "", lineDate: "", season: "", note: "On the 2026-27 roster", url: "https://mgoblue.com/sports/mens-basketball/roster" },
];

// Pro teams as Wikipedia listed them on January 1, 2027.
export const pros = [
  { name: "Marvin Bagley III", classOf: 2017, league: "NBA", team: "Denver Nuggets", detail: "Duke, 2017-18. The second pick of the 2018 NBA draft, by Sacramento" },
  { name: "Scotty Pippen Jr.", classOf: 2019, league: "NBA", team: "Memphis Grizzlies", detail: "Vanderbilt, 2019 to 2022. With Memphis since 2024" },
  { name: "Ziaire Williams", classOf: 2020, league: "NBA", team: "Los Angeles Lakers", detail: "Stanford, 2020-21. The tenth pick of the 2021 NBA draft" },
  { name: "Bronny James", classOf: 2023, league: "NBA", team: "Los Angeles Lakers", detail: "USC, 2023-24. The 55th pick of the 2024 NBA draft" },
  { name: "KJ Martin", classOf: 2019, league: "G League", team: "Iowa Wolves", detail: "The 52nd pick of the 2020 NBA draft. NBA seasons with Houston, the Clippers, Philadelphia and Utah" },
  { name: "Remy Martin", classOf: 2017, league: "G League", team: "Windy City Bulls", detail: "Arizona State, 2017 to 2021, and Kansas, 2021-22" },
  { name: "Christian Koloko", classOf: 2019, league: "Overseas", team: "Crvena zvezda (Serbia)", detail: "Arizona, 2019 to 2022. The 33rd pick of the 2022 NBA draft. NBA with Toronto, the Lakers, Memphis and Atlanta" },
  { name: "Brandon Boston Jr.", classOf: 2020, league: "Overseas", team: "Trabzonspor (Turkey)", detail: "Kentucky, 2020-21. The 51st pick of the 2021 NBA draft. NBA with the Clippers and New Orleans" },
  { name: "Duane Washington Jr.", classOf: 2018, league: "Overseas", team: "FC Bayern Munich (Germany)", detail: "Ohio State, 2018 to 2021. NBA with Indiana and Phoenix" },
  { name: "Amari Bailey", classOf: 2022, league: "Overseas", team: "Hapoel Be'er Sheva (Israel)", detail: "UCLA, 2022-23. The 41st pick of the 2023 NBA draft. NBA with Charlotte" },
  { name: "Cassius Stanley", classOf: 2019, league: "Overseas", team: "Kapfenberg Bulls (Austria)", detail: "Duke, 2019-20. The 54th pick of the 2020 NBA draft. NBA with Indiana and Detroit" },
  { name: "Cody Riley", classOf: 2017, league: "Overseas", detail: "UCLA. A professional since 2022, now in Israel's Liga Leumit" },
];

export const greats = [
  { name: "Marvin Bagley III", classOf: 2017, pos: "Forward", honors: ["Gatorade State Player of the Year, 2017"], note: "" },
  { name: "Cassius Stanley", classOf: 2019, pos: "Guard", honors: ["CIF-SS Open Division Player of the Year, 2019", "Trailblazer Award, 2019"], note: "17.8 points, 6.2 rebounds and 2.9 assists a game as a senior on the 32-3 state champions, per Wikipedia." },
  { name: "Brandon Boston Jr.", classOf: 2020, pos: "Guard and forward", honors: ["Cal-Hi Sports Mr. Basketball, 2020", "CIF-SS Open Division Player of the Year, 2020", "McDonald's All-American, 2020"], note: "One of the school's first two McDonald's All-Americans." },
  { name: "Ziaire Williams", classOf: 2020, pos: "Forward", honors: ["McDonald's All-American, 2020"], note: "15 points, 7.9 rebounds and 3.6 assists a game as a senior, per Wikipedia." },
  { name: "Amari Bailey", classOf: 2022, pos: "Guard", honors: ["Cal-Hi Sports Mr. Basketball, 2021, as a junior", "CIF-SS Open Division Player of the Year, 2021", "McDonald's All-American, 2022"], note: "" },
  { name: "Maximo Adams", classOf: 2026, pos: "Forward", honors: ["McDonald's All-American, 2026"], note: "14 points and eight rebounds in the 2025 state final, eight of the points in the last two minutes." },
  { name: "Brandon McCoy Jr.", classOf: 2026, pos: "Guard", honors: ["McDonald's All-American, 2026"], note: "20 points, six rebounds and four blocks in the 2026 state final." },
  { name: "Bronny James", classOf: 2023, pos: "Guard", honors: ["McDonald's All-American, 2023"], note: "" },
  { name: "Kijani Wright", classOf: 2022, pos: "", honors: ["McDonald's All-American, 2022"], note: "Played at USC." },
  { name: "Scotty Pippen Jr.", classOf: 2019, pos: "Guard", honors: ["Trailblazer Award, 2019"], note: "" },
  { name: "KJ Martin", classOf: 2019, pos: "Forward", honors: ["Trailblazer Award, 2019"], note: "" },
  { name: "Gavin Hightower", classOf: 2025, pos: "Guard", honors: [], note: "15 points and nine rebounds in the 2025 state final, after 25 against Redondo Union three days earlier." },
  { name: "Jahmel Taylor", pos: "", honors: ["CIF-SS Division 5A Player of the Year, 2011"], note: "On the first CIF Southern Section champions." },
  { name: "Cody Riley", classOf: 2017, pos: "Forward", honors: [], note: "On the 2015 state champions as a sophomore." },
  { name: "Christian Koloko", classOf: 2019, pos: "Center", honors: [], note: "" },
  { name: "Duane Washington Jr.", classOf: 2018, pos: "Guard", honors: [], note: "" },
  { name: "Remy Martin", classOf: 2017, pos: "Guard", honors: [], note: "" },
  { name: "Adam Seiko", pos: "", honors: [], note: "Played at San Diego State, 2018-19 to 2022-23." },
  { name: "Terren Frank", pos: "", honors: [], note: "Played at TCU, Vanderbilt, Idaho and Campbell." },
  { name: "Devearl Ramsey", pos: "", honors: [], note: "Played at Nevada and UC Santa Barbara." },
  { name: "Terrance McBride", pos: "", honors: [], note: "Played at Cornell and Rice." },
  { name: "Shy Odom", pos: "", honors: [], note: "Played at Howard and Vermont." },
];

// The school has no hall of fame page for basketball.
export const hall = [];

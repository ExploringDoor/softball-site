// ALUMNI. College lines were read on January 1, 2027 (ESPN, sports-reference and the colleges' own pages).
// No faces: every college roster photo sits behind a robots rule, so portraits stays empty.
// Tre Johnson and Jaylen Washington carry no class year: each is listed with the seasons he played here.
// programList: names from the Wildcat Club's own list of players at the next level that no 2026-27 roster could confirm.
// Written by _work/convert.py from research/data.json. Edit the script, not this file.

export const portraits = {};

export const alumniAsOf = "2027-01-01";

export const college = [
  {"name": "Samson Aletan", "classOf": 2023, "school": "Providence", "level": "NCAA Division I", "pos": "C", "year": "Sr.", "line": "5 points, 1 rebound, 1 assist vs St. John's", "lineDate": "2026-12-30", "season": "2.1 points, 2.0 rebounds per game in 12 games", "url": "https://www.espn.com/mens-college-basketball/player/gamelog/_/id/5177187/samson-aletan"},
  {"name": "Quinton Perkins", "classOf": 2023, "school": "Mercer", "level": "NCAA Division I", "pos": "G", "year": "Sr.", "line": "19 points, 2 rebounds, 3 assists vs ETSU", "lineDate": "2026-12-30", "season": "14.0 points, 3.4 assists per game in 16 games", "url": "https://www.espn.com/mens-college-basketball/player/gamelog/_/id/5176784/quinton-perkins-ii"},
  {"name": "Jaylen Washington", "here": "On the 2022-23 state champions", "school": "Western Michigan", "level": "NCAA Division I", "pos": "G", "year": "Jr.", "line": "11 points, 3 rebounds, 3 assists at USC", "lineDate": "2026-12-22", "season": "10.9 points, 3.7 assists per game in 13 games", "url": "https://wmubroncos.com/sports/mens-basketball/roster/jaylen-washington/16002"},
  {"name": "Kyle Moran", "school": "Texas A&M", "level": "NCAA Division I", "pos": "G", "year": "Gr.", "line": "", "lineDate": "", "note": "On the 2026-27 roster", "url": "https://12thman.com/sports/mens-basketball/roster/player/kyle-moran"},
  {"name": "Khaleel Thomas", "classOf": 2023, "school": "Concordia University Texas", "level": "NCAA Division III", "pos": "G", "year": "Sr.", "line": "5 points, 2 rebounds, 3 assists vs Howard Payne", "lineDate": "2026-12-29", "season": "", "url": "https://athletics.concordia.edu/sports/mens-basketball/roster/khaleel-thomas/7630"},
  {"name": "Elias DeMent", "classOf": 2025, "school": "Trinity University", "level": "NCAA Division III", "pos": "F", "year": "So.", "line": "4 points, 1 rebound vs Oglethorpe", "lineDate": "2026-12-11", "season": "", "url": "https://trinitytigers.com/sports/mens-basketball/roster/elias-dement/10010"},
  {"name": "Braylon Moses", "classOf": 2025, "school": "McPherson College", "level": "", "pos": "G", "year": "So.", "line": "", "lineDate": "", "note": "On the 2026-27 roster", "url": "https://macbulldogs.com/sports/mens-basketball/roster/braylon-moses/11693"},
];

export const pros = [
  {"name": "Tre Johnson", "league": "NBA", "team": "Washington Wizards", "detail": "A Wildcat for three seasons, 2020-21 to 2022-23, and the most valuable player of the 2023 state final. One season at Texas, then the sixth pick in the 2025 NBA draft", "line": "12 points, 3 rebounds, 5 assists at Toronto Raptors", "lineDate": "2026-12-30", "url": "https://www.espn.com/nba/player/gamelog/_/id/5238230/tre-johnson"},
  {"name": "Josh Carter", "classOf": 2005, "league": "Overseas", "detail": "Texas A&M, 2005 to 2009: 1,566 points in 135 games. Then pro seasons in Germany, Israel, Russia, Italy, Turkey, France and Greece from 2009 to 2022, per Wikipedia"},
  {"name": "Warren Carter", "classOf": 2003, "league": "Overseas", "detail": "Illinois, 2003 to 2007: 13.7 points a game as a senior. Then pro seasons in Turkey, Spain, Latvia, Greece, Israel, Belgium, Venezuela, the Dominican Republic, New Zealand and France from 2007 to 2015, per Wikipedia"},
];

export const greats = [
  {"name": "Tre Johnson", "pos": "Guard", "honors": ["UIL Class 6A championship game MVP, 2023", "Mr. Texas Basketball Player of the Year, 2023", "More than 2,000 points in three seasons"], "note": "Scored 29 in the 2023 state final and 28 against unbeaten Plano in the 2022 area round."},
  {"name": "Samson Aletan", "classOf": 2023, "pos": "Center", "honors": ["UIL Class 6A all-tournament team, 2023", "District 7-6A Defensive Player of the Year"], "note": "10 points, 10 rebounds and 7 blocks in the 2023 state final. Played three seasons at Yale and is at Providence in 2026-27."},
  {"name": "Quinton Perkins", "classOf": 2023, "pos": "Guard", "honors": ["First team All-District, 2023", "State champion, 2023"], "note": "Scored 26 in the 2023 bi-district win over Arlington Bowie. Now at Mercer."},
  {"name": "Noah McDavid", "classOf": 2021, "pos": "Guard", "honors": ["1,000 career points", "17 points in the first playoff win since 2009"], "note": "Averaged 23 points a game as a senior, as Coach Duffield told the Lake Highlands Advocate. Played at Tarleton State, Arkansas State and Midwestern State."},
  {"name": "Preston Lawrence", "classOf": 2020, "pos": "", "honors": ["District Offensive MVP, 2020", "1,000 career points"], "note": "The first freshman in 14 years on the varsity, per the Lake Highlands Advocate. Played at Rogers State."},
  {"name": "Lado Laku", "classOf": 2020, "pos": "", "honors": ["All state and all district, per his Arkansas State bio"], "note": "Played at Texas A&M-Corpus Christi, Cal State Fullerton, Indian Hills, Arkansas State and Northwestern State."},
  {"name": "Trey Bingham", "pos": "", "honors": ["33 points in a game, the most found in print"], "note": "Scored 33 against Richardson on February 18, 2011, and 31 four days later in the bi-district game against Garland Lakeview Centennial."},
  {"name": "Ricky Zorn", "classOf": 2010, "pos": "", "honors": ["25 points in the 2010 bi-district game"], "note": "Went on to play football at Harvard."},
  {"name": "Cameron Johnson", "classOf": 2007, "pos": "", "honors": ["TABC Class 5A All-State", "First team All-District 9-5A"], "note": "19 points and 9 rebounds a game as a senior. Played at Texas State from 2007 to 2011."},
  {"name": "Cortney Dunn", "classOf": 2007, "pos": "", "honors": [], "note": "Played 80 games at Boston College from 2007 to 2011."},
  {"name": "Josh Carter", "classOf": 2005, "pos": "", "honors": ["District MVP, 2005", "LHHS Athletic Wall of Fame, 2018"], "note": ""},
  {"name": "Warren Carter", "classOf": 2003, "pos": "Forward", "honors": ["All state twice", "LHHS Athletic Wall of Fame, 2020"], "note": "25.6 points and 12.3 rebounds a game as a senior."},
  {"name": "Sea Lonergan", "pos": "", "honors": ["Nearly 17 points a game in 1991-92"], "note": "19 points and 8 rebounds a game early in 1992-93, with 29 against Garland in the Coca-Cola tournament."},
  {"name": "Jerry Allen", "classOf": 1968, "pos": "Guard", "honors": ["State champion, 1968"], "note": "Made the two free throws with ten seconds left that won the 1968 state final, and was 7 for 7 at the line by his own account. Later served on the Dallas City Council."},
  {"name": "Richard Langdon", "classOf": 1968, "pos": "", "honors": ["UIL Class 3A all-tournament team, 1968"], "note": ""},
  {"name": "Doug Tanck", "classOf": 1968, "pos": "", "honors": ["UIL Class 3A all-tournament team, 1968"], "note": ""},
];

export const hall = [
  {"name": "The 1968 state championship team", "role": "First inductees of the LHHS Hall of Fame", "inducted": 1993},
  {"name": "Josh Carter", "role": "Class of 2005", "inducted": 2018},
  {"name": "Warren Carter", "role": "Class of 2003", "inducted": 2020},
  {"name": "Rob Wylie", "role": "Head coach, 1998 to 2016", "inducted": 2025},
];

export const programList = [
  {"name": "Jeffrey Warfield", "classOf": 2025, "school": "Bethany University"},
  {"name": "Chidi Umeh", "classOf": 2023, "school": "Kilgore College"},
  {"name": "Jaire Williams", "classOf": 2023, "school": "Brookhaven College"},
  {"name": "Adam Lopez", "classOf": 2022, "school": "University of the Ozarks"},
  {"name": "Jeremy Griffin", "classOf": 2021, "school": "Southwestern College (Kansas)"},
  {"name": "Mohamad Shamait", "classOf": 2021, "school": "Richland College"},
  {"name": "Ike Umeh", "classOf": 2019, "school": "Bethel College (Kansas)"},
  {"name": "Langston Flowers", "classOf": 2019, "school": "Hesston College"},
  {"name": "Darius Roden", "classOf": 2019, "school": "Murray State College"},
  {"name": "Solomon Mitchell", "classOf": 2019, "school": "Brookhaven College"},
];

export const programListNote = "Also on the Lake Highlands Wildcat Club's own list of Wildcats at the next level, classes of 2019 to 2025, as that page names them. None could be found on a 2026-27 roster.";

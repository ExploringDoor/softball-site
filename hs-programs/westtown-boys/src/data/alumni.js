// ALUMNI. Every line comes from a page opened on Dec. 24, 2026 (college roster
// and box score pages, ESPN game logs, Eurobasket, Wikipedia); the URLs are in
// research/data.json and _work/alumni_tracker.json. Levels are labelled exactly:
// NBA, G League, Overseas pro, NCAA Division I. "College" is used where the
// roster page does not state the division. One former player is left off the
// site by the lead's ruling.

export const alumniAsOf = "2026-12-24";

// On a college roster in 2026-27, with the latest game line and its date.
export const college = [
  {"name": "Matt Mayock", "classOf": 2023, "school": "American University", "level": "NCAA Division I", "pos": "F", "year": "Sr.", "line": "8 points, 2 rebounds, 4 assists in 35 minutes at Penn", "lineDate": "2026-12-22", "season": "", "path": "", "url": "https://aueagles.com/sports/mens-basketball/roster", "pts": 8, "reb": 2, "ast": 4, "min": 35, "opp": "Penn", "away": true},
  {"name": "Malik Rasul", "classOf": 2024, "school": "Lafayette College", "level": "NCAA Division I", "pos": "F", "year": "Jr.", "line": "Played 1 minute at Richmond", "lineDate": "2026-12-21", "season": "", "path": "", "url": "https://goleopards.com/sports/mens-basketball/roster", "pts": 0, "reb": 0, "ast": 0, "min": 1, "opp": "Richmond", "away": true, "photo": "/photos/alumni/malik-rasul.jpg"},
  {"name": "Jayden Forsythe", "classOf": 2025, "school": "William & Mary", "level": "NCAA Division I", "pos": "G", "year": "So.", "line": "2 rebounds, 1 steal in 12 minutes vs Averett", "lineDate": "2026-11-20", "season": "", "path": "Earlier: West Virginia", "url": "https://tribeathletics.com/sports/mens-basketball/roster", "pts": 0, "reb": 2, "ast": 0, "min": 12, "opp": "Averett", "away": false, "photo": "/photos/alumni/jayden-forsythe.jpg"},
  {"name": "Cam Wallace", "classOf": 2025, "school": "Temple University", "level": "NCAA Division I", "pos": "G", "year": "So.", "line": "Played 1 minute vs Dartmouth", "lineDate": "2026-12-16", "season": "", "path": "", "url": "https://owlsports.com/sports/mens-basketball/roster", "pts": 0, "reb": 0, "ast": 0, "min": 1, "opp": "Dartmouth", "away": false, "photo": "/photos/alumni/cam-wallace.jpg"},
  {"name": "Jayden Kelsey", "classOf": 2025, "school": "Binghamton University", "level": "NCAA Division I", "pos": "G", "year": "So.", "line": "1 assist in 10 minutes at Syracuse", "lineDate": "2026-12-22", "season": "", "path": "", "url": "https://bubearcats.com/sports/mens-basketball/roster", "pts": 0, "reb": 0, "ast": 1, "min": 10, "opp": "Syracuse", "away": true},
  {"name": "Adam Walker", "classOf": 2026, "school": "Purdue Fort Wayne", "level": "NCAA Division I", "pos": "F", "year": "Fr.", "line": "Played 3 minutes at Wisconsin", "lineDate": "2026-12-22", "season": "", "path": "", "url": "https://gomastodons.com/sports/mens-basketball/roster", "pts": 0, "reb": 0, "ast": 0, "min": 3, "opp": "Wisconsin", "away": true, "photo": "/photos/alumni/adam-walker.jpg"},
  {"name": "Quin Berger", "classOf": 2022, "school": "University of Miami", "level": "NCAA Division I", "pos": "G", "year": "Sr.", "line": "1 assist in 4 minutes vs Alcorn State", "lineDate": "2026-12-16", "season": "", "path": "Earlier: Saint Joseph's, Bucknell", "url": "https://miamihurricanes.com/sports/mbball/roster/", "pts": 0, "reb": 0, "ast": 1, "min": 4, "opp": "Alcorn State", "away": false, "photo": "/photos/alumni/quin-berger.jpg"},
  {"name": "Jameel Brown", "classOf": 2022, "school": "University of Delaware", "level": "NCAA Division I", "pos": "G", "year": "Fifth year", "line": "10 points, 5 rebounds, 2 assists in 32 minutes at Bryant", "lineDate": "2026-12-20", "season": "", "path": "Earlier: Penn State, Temple", "url": "https://bluehens.com/sports/mens-basketball/roster", "pts": 10, "reb": 5, "ast": 2, "min": 32, "opp": "Bryant", "away": true, "photo": "/photos/alumni/jameel-brown.jpg"},
  {"name": "Franck Kepnang", "classOf": 2021, "school": "University of Kentucky", "level": "NCAA Division I", "pos": "C", "year": "Graduate", "line": "9 points, 5 rebounds, 1 steal in 10 minutes vs Sacred Heart", "lineDate": "2026-12-22", "season": "", "path": "Earlier: Oregon, Washington", "url": "https://ukathletics.com/sports/mbball/roster/", "pts": 9, "reb": 5, "ast": 0, "min": 10, "opp": "Sacred Heart", "away": false, "photo": "/photos/alumni/franck-kepnang.jpg"},
  {"name": "Noah Collier", "classOf": 2020, "school": "La Salle University", "level": "NCAA Division I", "pos": "F", "year": "Graduate", "line": "8 points, 8 rebounds, 1 assist, 1 steal in 21 minutes at BYU", "lineDate": "2026-12-22", "season": "", "path": "Earlier: Pittsburgh, William & Mary", "url": "https://goexplorers.com/sports/mens-basketball/roster", "pts": 8, "reb": 8, "ast": 1, "min": 21, "opp": "BYU", "away": true},
  {"name": "Wade Chiddick", "classOf": null, "school": "Villanova University", "level": "NCAA Division I", "pos": "G", "year": "Graduate", "line": "", "lineDate": "", "season": "", "path": "Two appearances this season per Villanova", "url": "https://villanova.com/sports/mens-basketball/roster"},
  {"name": "Se'yphon Triplett", "classOf": 2023, "school": "American International College", "level": "College", "pos": "Wing", "year": "Sr.", "line": "2 points, 1 rebound, 1 assist, 1 block in 11 minutes at Queens", "lineDate": "2026-12-12", "season": "", "path": "Earlier: Stonehill", "url": "https://aicyellowjackets.com/sports/mens-basketball/roster", "pts": 2, "reb": 1, "ast": 1, "min": 11, "opp": "Queens", "away": true},
  {"name": "Jahmare Memphis", "classOf": 2025, "school": "Thomas Jefferson University", "level": "College", "pos": "G", "year": "So.", "line": "9 points, 2 rebounds, 3 assists, 3 steals in 29 minutes at Saint Anselm", "lineDate": "2026-12-18", "season": "", "path": "", "url": "https://jeffersonrams.com/sports/mens-basketball/roster", "pts": 9, "reb": 2, "ast": 3, "min": 29, "opp": "Saint Anselm", "away": true, "photo": "/photos/alumni/jahmare-memphis.jpg"},
  {"name": "Eb Ehigie", "classOf": 2026, "school": "Franklin & Marshall College", "level": "College", "pos": "F", "year": "Fr.", "line": "", "lineDate": "", "season": "", "path": "On the roster; no game appearance yet", "url": "https://godiplomats.com/sports/mens-basketball/roster", "photo": "/photos/alumni/eb-ehigie.jpg"},
];

// Played or playing for pay. team is set (and active is true) for those on a
// roster in December 2026; line and lineDate are their latest game.
export const pros = [
  {"name": "Mo Bamba", "classOf": 2017, "league": "NBA", "detail": "Texas, 2017-18. Sixth pick of the 2018 NBA draft by the Orlando Magic. Has also played for the Lakers, 76ers, Clippers, Pelicans and Raptors.", "team": "Utah Jazz", "active": true, "line": "Played 6 minutes at Chicago Bulls", "lineDate": "2026-12-16", "pts": 0, "reb": 0, "ast": 0, "min": 6, "opp": "Chicago Bulls", "away": true, "photo": "/photos/alumni/mo-bamba.jpg"},
  {"name": "Dereck Lively II", "classOf": 2022, "league": "NBA", "detail": "Duke, 2022-23. Twelfth pick of the 2023 NBA draft, traded on draft night to Dallas.", "team": "Dallas Mavericks", "active": true, "note": "Has not played yet in 2026-27 while he returns from foot surgery."},
  {"name": "Georgios Papagiannis", "classOf": null, "league": "Overseas pro", "detail": "Played the 2013-14 season at Westtown. Thirteenth pick of the 2016 NBA draft. Played in the NBA for the Sacramento Kings and Portland Trail Blazers, then Panathinaikos, Fenerbahce and Monaco.", "team": "Anadolu Efes, Turkey (EuroLeague)", "active": true, "line": "Played 2:28 at Maccabi Tel Aviv", "lineDate": "2026-12-23", "pts": 0, "reb": 0, "ast": 0, "min": 2, "opp": "Maccabi Tel Aviv", "away": true, "photo": "/photos/alumni/georgios-papagiannis.jpg", "nba": true, "classNote": "At Westtown in 2013-14"},
  {"name": "Jalen Warley", "classOf": 2021, "league": "G League", "detail": "Florida State, 2021 to 2024, then Virginia and Gonzaga.", "team": "Noblesville Boom", "active": true, "line": "2 points, 5 rebounds, 5 assists, 1 block in 25 minutes vs Oklahoma City Blue", "lineDate": "2026-12-22", "pts": 2, "reb": 5, "ast": 5, "min": 25, "opp": "Oklahoma City Blue", "away": false},
  {"name": "Brandon Randolph", "classOf": 2017, "league": "Overseas pro", "detail": "Arizona, 2017 to 2019. Earlier in the G League.", "team": "Chiba Jets, Japan", "active": true, "line": "29 points, 4 rebounds, 4 assists, 1 steal in 30 minutes vs Yokohama BC", "lineDate": "2026-12-18", "pts": 29, "reb": 4, "ast": 4, "min": 30, "opp": "Yokohama BC", "away": false},
  {"name": "Jake Forrester", "classOf": 2018, "league": "Overseas pro", "detail": "Indiana, Temple and Saint Louis, 2018 to 2023. Has played in Germany, Greece and France.", "team": "Iraklis Thessaloniki, Greece", "active": true, "line": "9 points, 5 rebounds, 2 assists, 1 block in 20 minutes vs AEK Larnaca", "lineDate": "2026-12-23", "pts": 9, "reb": 5, "ast": 2, "min": 20, "opp": "AEK Larnaca", "away": false},
  {"name": "Jalen Gaffney", "classOf": 2019, "league": "Overseas pro", "detail": "UConn, 2019 to 2022, and Florida Atlantic, 2022 to 2024.", "team": "KK Alkar, Croatia", "active": true, "line": "3 points, 4 rebounds, 2 assists in 14 minutes vs Cibona", "lineDate": "2026-12-20", "pts": 3, "reb": 4, "ast": 2, "min": 14, "opp": "Cibona", "away": false},
  {"name": "Cam Reddish", "classOf": 2018, "league": "NBA", "detail": "Duke, 2018-19. Tenth pick of the 2019 NBA draft by the Atlanta Hawks. Played for the Hawks, Knicks, Trail Blazers and Lakers through 2024, then in Lithuania and the G League. A free agent in December 2026.", "team": "", "active": false, "photo": "/photos/alumni/cam-reddish.jpg"},
  {"name": "Daniel Ochefu", "classOf": null, "league": "NBA", "detail": "Villanova, 2012 to 2016. Washington Wizards, 2016-17, then the G League and clubs overseas. A free agent in December 2026.", "team": "", "active": false, "photo": "/photos/alumni/daniel-ochefu.jpg", "classNote": "At Westtown through 2011-12"},
  {"name": "Jared Nickens", "classOf": 2014, "league": "Pro, Canada", "detail": "Maryland, 2014 to 2018. Played professionally in Canada; last game on record is March 2020.", "team": "", "active": false},
];

// First round NBA draft picks.
export const draft = [
  {"name": "Mo Bamba", "classOf": 2017, "year": 2018, "pick": 6, "team": "Orlando Magic", "college": "Texas"},
  {"name": "Cam Reddish", "classOf": 2018, "year": 2019, "pick": 10, "team": "Atlanta Hawks", "college": "Duke"},
  {"name": "Dereck Lively II", "classOf": 2022, "year": 2023, "pick": 12, "team": "Oklahoma City Thunder, traded to Dallas", "college": "Duke"},
  {"name": "Georgios Papagiannis", "classOf": null, "year": 2016, "pick": 13, "team": "Phoenix Suns, traded to Sacramento", "college": "Panathinaikos, Greece"},
];

// Played in college earlier, as named by the school or a game story.
export const collegeBefore = [
  {"name": "TJ Berger", "classOf": 2020, "schools": "Georgetown, San Diego, Lafayette, Southern New Hampshire", "level": "NCAA Division I"},
  {"name": "Jair Bolden", "classOf": 2016, "schools": "George Washington, South Carolina, Butler", "level": "NCAA Division I"},
  {"name": "Anthony Ochefu", "classOf": 2017, "schools": "Stony Brook, Delaware", "level": "NCAA Division I"},
  {"name": "Ny'Mire Little", "classOf": 2021, "schools": "Albany", "level": "NCAA Division I"},
  {"name": "Dockery Walker", "classOf": null, "schools": "Brown", "level": "NCAA Division I"},
  {"name": "Longji Yiljep", "classOf": null, "schools": "Brown", "level": "NCAA Division I"},
  {"name": "Matthew Lee", "classOf": 2010, "schools": "Mercyhurst", "level": "College"},
  {"name": "Nanribet Yiljep", "classOf": 2011, "schools": "Skidmore", "level": "College"},
  {"name": "Berk Atuk", "classOf": 2011, "schools": "Bard", "level": "College"},
  {"name": "Eli Kell-Abrams", "classOf": 2011, "schools": "Emerson", "level": "College"},
  {"name": "Josh Harris", "classOf": 2008, "schools": "Franklin & Marshall", "level": "College"},
];

// All time greats. Honors are word for word from the sources.
export const greats = [
  {"name": "Mo Bamba", "classOf": 2017, "pos": "Center", "honors": ["McDonald's All-American, 2017", "State champion, 2016 and 2017", "All Friends Schools League first team, 2017", "Sixth pick of the 2018 NBA draft"], "note": "Averaged 14 points, 11 rebounds and 6 blocks a game as a junior. One season at Texas, then the NBA.", "photo": "/photos/alumni/mo-bamba.jpg"},
  {"name": "Cam Reddish", "classOf": 2018, "pos": "Forward", "honors": ["McDonald's All-American, 2018", "Mr. Pennsylvania Basketball, 2018", "Pennsylvania player of the year in his classification, 2018", "State champion, 2016 and 2017", "Tenth pick of the 2019 NBA draft"], "note": "Averaged 26.6 points a game as a senior and is on the Friends Schools League list of 50 point games with a 53 point night. Scored 17 in the 2016 state final as a sophomore.", "photo": "/photos/alumni/cam-reddish.jpg"},
  {"name": "Dereck Lively II", "classOf": 2022, "pos": "Center", "honors": ["McDonald's All-American, 2022", "Naismith National High School All-American first team, 2022", "No. 1 player in the class of 2022 (ESPN)", "Pennsylvania all state Non-PIAA player of the year, 2022", "State champion, 2020 and 2022", "Twelfth pick of the 2023 NBA draft"], "note": "More than 1,000 rebounds in three seasons. Blocked eight shots in one league game as a sophomore and closed his career with 11 points, 12 rebounds and four blocks in the 2022 state final."},
  {"name": "Georgios Papagiannis", "classOf": null, "pos": "Center", "honors": ["Pennsylvania all state, Class AA, 2014", "Friends Schools League champion, 2014", "Thirteenth pick of the 2016 NBA draft"], "note": "Came from Greece for the 2013-14 season and averaged 13.3 points a game.", "photo": "/photos/alumni/georgios-papagiannis.jpg"},
  {"name": "Brandon Randolph", "classOf": 2017, "pos": "Guard", "honors": ["State champion, 2016 and 2017", "All Friends Schools League first team, 2017"], "note": "Scored 29 in the 2016 state final and 25 in the 2017 final. Played at Arizona."},
  {"name": "Jalen Gaffney", "classOf": 2019, "pos": "Guard", "honors": ["Pennsylvania all state player of the year, 2019", "All Friends Schools League first team, 2018 and 2019"], "note": "Scored 20 and made the go ahead free throws in the 2019 league final. Played at UConn and Florida Atlantic."},
  {"name": "Jake Forrester", "classOf": 2018, "pos": "Forward", "honors": ["1,392 career points", "State champion, 2017", "All Friends Schools League first team, 2017 and 2018"], "note": "The highest career point total found for any Westtown player."},
  {"name": "Jalen Warley", "classOf": 2021, "pos": "Guard", "honors": ["State champion, 2020", "All Friends Schools League first team, 2020"], "note": "Led Westtown with 19 points in the 2020 state final as a junior. Played at Florida State and Gonzaga."},
  {"name": "Noah Collier", "classOf": 2020, "pos": "Forward", "honors": ["State champion, 2017 and 2020", "All Friends Schools League first team, 2018, 2019 and 2020"], "note": "Three time all league pick. Scored 15 in the 2020 state final."},
  {"name": "Quin Berger", "classOf": 2022, "pos": "Guard", "honors": ["1,043 career points", "State champion, 2020 and 2022", "Pennsylvania all state Non-PIAA third team, 2022"], "note": "Made five three pointers and scored 17 in the 2022 state final.", "photo": "/photos/alumni/quin-berger.jpg"},
  {"name": "Jameel Brown", "classOf": 2022, "pos": "Guard", "honors": ["Pennsylvania all state Non-PIAA first team, 2022", "State champion, 2022", "All Friends Schools League first team, 2022"], "note": "Finished his high school career with 1,053 points, the first season of it at Haverford School.", "photo": "/photos/alumni/jameel-brown.jpg"},
  {"name": "Jared Nickens", "classOf": 2014, "pos": "Guard", "honors": ["Pennsylvania all state first team, Class AA, 2014", "Friends Schools League champion, 2014", "All Friends Schools League, 2013"], "note": "Averaged 14.6 points a game as a senior. Played four seasons at Maryland."},
  {"name": "Daniel Ochefu", "classOf": null, "pos": "Center", "honors": ["All Friends Schools League, 2009", "Friends Schools League champion, 2012"], "note": "Scored 16 in the 2012 state final. Played four seasons at Villanova and reached the NBA with the Washington Wizards.", "photo": "/photos/alumni/daniel-ochefu.jpg"},
];

// The school has no basketball hall of fame that any source lists.
export const hall = [];

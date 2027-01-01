// COACHES. Head coach confirmed for 2026-27 by the MaxPreps staff page (updated Nov. 13, 2026), the
// school athletics page (Nov. 17, 2026) and the coaches association directory ("2000-2027").

export const headCoach = {
  name: "Jamal Gomes",
  title: "Head Coach",
  since: "2000-01",
  classOf: 1991,
  photo: "/photos/coaches/jamal-gomes.jpg",
  photoPos: "50% 12%",
  photoNote: "Portrait from Coach Gomes' own camp site.",
  wide: null,
  homeLine: "Class of 1991. Fifteen state championships in 26 seasons, on a floor that carries his name.",
  bio: [
    "Jamal Gomes is a 1991 Hendricken graduate who still owns the school record for points in a season, 652 as a senior in 1990-91. That year he was the Gatorade Rhode Island Player of the Year, first team All State and a Converse All-American, and he had already won a state title as a player in 1989.",
    "He went on to Stonehill College, where he was captain, scored 1,082 points in 109 games and played for Ray Pepin, the man Hendricken's gym is named for. After playing professionally in Ireland he came back to teach at Hendricken in 1998, joined the bench, and took over two weeks into the 2000-01 season at age 25.",
    "His teams have won 15 state championships: seven in a row from 2004 to 2010, then 2014, 2016, 2017, 2018, 2020, 2021, 2022 and 2023. The court inside Ray Pepin Gymnasium was named for him on Dec. 18, 2018, and he has also been the school's athletic director since June 2019.",
  ],
  // No page prints a full career record. His camp site says he won his 500th game in 2025 and has
  // "over 500 career victories", so there is no running total and no bar toward a number.
  careerBase: null,
  careerSaid: { text: "Over 500 career wins, per his own camp site", detail: "He won his 500th game as head coach in 2025, per his own camp site. No page prints the full record.", asOf: "2027-01-01" },
  league: { w: 362, l: 86, through: "2025-26" },
  stops: [
    { school: "Bishop Hendricken", years: "2000-01 to today", w: null, l: null, here: true, note: "League games, added up here from the yearly standings: 362-86 through 2025-26" },
  ],
  hereNote: "No page prints his full record, so none is shown. The 500th win is his camp site's own statement. The league figure is our sum of the final standings of each season since 2000-01.",
  milestones: [],
  honors: [
    "Coaches association Coach of the Year: 2004, 2006, 2024",
    "Coaches association Championship Coach of the Year: 2004 to 2009",
    "Rhode Island Sports Awards Boys Coach of the Year: 2009",
    "USA Today Rhode Island Boys Basketball Coach of the Year: 2016",
    "NFHS Rhode Island Boys Basketball Coach of the Year: 2016",
    "Bishop Hendricken Athletic Hall of Fame: 2012",
    "Stonehill College Athletic Hall of Fame: 2019",
  ],
  timeline: [
    { date: "1989", text: "Wins a state title as a Hendricken player under Steve Ceseretti." },
    { date: "1990-91", text: "Scores 652 points as a senior, still the school season record. Gatorade Rhode Island Player of the Year." },
    { date: "1991 to 1995", text: "Plays for Ray Pepin at Stonehill College: captain, 1,082 points, 357 assists and 150 steals in 109 games." },
    { date: "1998", text: "Comes back to Hendricken to teach and joins the bench." },
    { date: "2000-01", text: "Takes over as head coach two weeks into the season, at age 25." },
    { date: "2004", text: "First state title, 71-48 over Mount Pleasant." },
    { date: "March 13, 2010", text: "Seventh state title in a row, tying the state record." },
    { date: "March 11, 2018", text: "Eleventh state title, 69-61 over Mount Pleasant." },
    { date: "Dec. 18, 2018", text: "The floor inside Ray Pepin Gymnasium is named Jamal Gomes '91 Court." },
    { date: "June 2019", text: "Also becomes athletic director, the school's third since 1971." },
    { date: "March 12, 2023", text: "Fifteenth state title, 67-61 over La Salle." },
    { date: "2025", text: "Wins his 500th game as head coach, per his camp site." },
  ],
  photos: [],
};

export const staff = [
  { name: "Peter Almonte Jr.", role: "Assistant Coach", note: "", photo: "" },
  { name: "Peter Almonte", role: "Statistician", note: "", photo: "" },
];
export const staffNote = "Staff as listed on MaxPreps for 2026-27 (updated Nov. 13, 2026). The school does not publish a basketball staff list, so other assistants may be missing.";
export const staffPhotos = [];

// Every head coach, oldest first. Overall records before 2005-06 were not found, so w and l stay
// null and the league record, known for every season, is given in league.
export const coachHistory = [
  { name: "Lou Santiano", years: "1960-61", w: null, l: null, league: "3-11", titles: 0, note: "The first head coach." },
  { name: "Tom Henry", years: "1961-62 to 1962-63", w: null, l: null, league: "9-19", titles: 0, note: "" },
  { name: "Alfred Berard", years: "1963-64 to 1966-67", w: null, l: null, league: "34-20", titles: 0, note: "Took the program to its first state final, in 1967." },
  { name: "Ray Pepin", years: "1967-68 to 1983-84", w: null, l: null, league: "209-61", titles: 3, note: "State champions 1979, 1981 and 1983, the 22-0 league season and the New England title. Rhode Island Coach of the Year in each title year. Left to be head coach and athletic director at Stonehill College, where he went 177-141 and coached Jamal Gomes. The gym carries his name." },
  { name: "Steve Ceseretti", years: "1984-85 to 1999-2000", w: null, l: null, league: "212-62", titles: 3, note: "State champions 1989, 1995 and 1997. Made the playoffs in all 16 of his seasons. Coaches association Hall of Fame, 2007." },
  { name: "Jamal Gomes", years: "2000-01 to today", w: null, l: null, league: "362-86", titles: 15, note: "Class of 1991. Fifteen state titles, seven of them in a row. League record through 2025-26.", current: true },
];

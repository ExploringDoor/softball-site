// ALUMNI: playing now, the pros, the greats and the school's hall of fame.
// Every line is from research/data.json (alumni, records) with its source there. Basketball only.

// FACES: official pictures from each player's own college roster page (the address is in url).
// Khallid Hart, Sean Forrest, Corey Perkins, Sabri Thompson and Nnanna Njoku are cut from game pictures on those
// pages, where the jersey number matches the roster. The rest are roster headshots.
export const portraits = {
  "Khallid Hart": { src: "/photos/coaches/khallid-hart.jpg", pos: "50% 15%", from: "college", url: "https://goredfoxes.com/sports/mens-basketball/roster/khallid-hart/7391" },
  "Jayden Taylor": { src: "/photos/alumni/jayden-taylor.jpg", pos: "50% 20%", from: "college", url: "https://bluehens.com/sports/mens-basketball/roster" },
  "Sean Forrest": { src: "/photos/alumni/sean-forrest.jpg", pos: "50% 15%", from: "college", url: "https://kingscollegeathletics.com/sports/mens-basketball/roster/sean-forrest/12876" },
  "Nnanna Njoku": { src: "/photos/alumni/nnanna-njoku.jpg", pos: "50% 15%", from: "college", url: "https://villanova.com/sports/mens-basketball/roster/nnanna-njoku/13678" },
  "Brandon Dwyer": { src: "/photos/alumni/brandon-dwyer.jpg", pos: "50% 20%", from: "college", url: "https://fgcuathletics.com/sports/mens-basketball/roster/brandon-dwyer/9063" },
  "Jyare Davis": { src: "/photos/alumni/jyare-davis.jpg", pos: "50% 20%", from: "college", url: "https://cuse.com/sports/basketball/roster/davis-jyre/23838" },
  "Corey Perkins": { src: "/photos/alumni/corey-perkins.jpg", pos: "50% 15%", from: "college", url: "https://dsuhornets.com/roster.aspx?rp_id=5677" },
  "Connor Rufo": { src: "/photos/alumni/connor-rufo.jpg", pos: "50% 20%", from: "college", url: "https://bluehens.com/sports/mens-basketball/roster/connor-rufo/8724" },
  "Mikey Dixon": { src: "/photos/alumni/mikey-dixon.jpg", pos: "50% 20%", from: "college", url: "https://redstormsports.com/sports/mens-basketball/roster/mikey-dixon/3659" },
  "Eric Ayala": { src: "/photos/alumni/eric-ayala.jpg", pos: "50% 20%", from: "college", url: "https://umterps.com/sports/mens-basketball/roster/eric-ayala/9553" },
  "Anthony Mosley": { src: "/photos/alumni/anthony-mosley.jpg", pos: "50% 20%", from: "college", url: "https://bluehens.com/sports/basketball/roster/mosley-anthony/5905" },
  "Sabri Thompson": { src: "/photos/alumni/sabri-thompson.jpg", pos: "50% 15%", from: "college", url: "https://nsudemons.com/sports/mens-basketball/roster/sabri-thompson/4093" },
  "Trevor Cooney": { src: "/photos/alumni/trevor-cooney.jpg", pos: "50% 20%", from: "college", url: "https://cuse.com/sports/mens-basketball/roster/cooney-trevor/12214" },
  "Tyson Waterman": { src: "/photos/alumni/tyson-waterman.jpg", pos: "50% 20%", from: "college", url: "https://winthropeagles.com/honors/hall-of-fame/tyson-waterman/20" },
};

// The date the college lines were last checked.
export const alumniAsOf = "2027-01-01";

// Playing in college in 2026-27.
export const college = [
  { name: "Sean Forrest", classOf: 2023, school: "King's College (PA)", level: "NCAA Division III", pos: "F", year: "Sr.", line: "8 points, 8 rebounds, 2 assists vs Lebanon Valley", lineDate: "2026-12-15", season: "8.2 points, 4.7 rebounds a game through nine games, December 15. A starter in all nine", url: "https://kingscollegeathletics.com/sports/mens-basketball/roster/sean-forrest/12876" },
  { name: "Jayden Taylor", classOf: 2025, school: "Delaware", level: "NCAA Division I", pos: "F", year: "So.", line: "2 points, 1 rebound in a 77-56 win", lineDate: "2026-12-29", season: "2.8 points, 1.7 rebounds a game through nine games, December 29. A high of 11 points against Wilson on November 17", url: "https://bluehens.com/sports/mens-basketball/roster" },
  { name: "Khareem Hart", classOf: 2025, school: "Goldey-Beacom", level: "NCAA Division II", pos: "G", year: "So.", line: "", lineDate: "", season: "", url: "https://www.gbcathletics.com/sports/mens-basketball/roster/khareem-hart/5072" },
  { name: "Stephen Conway", classOf: 2025, school: "Moravian", level: "NCAA Division III", pos: "", year: "", line: "4 points, 4 rebounds at King's College", lineDate: "2026-11-14", season: "", url: "" }   // the latest game found for him. Sean Forrest played in it for King's,
];

// Everyone who turned pro.
export const pros = [
  { name: "Walter Davis", classOf: 1973, league: "NBA", detail: "North Carolina, then the Phoenix Suns, Denver Nuggets and Portland Trail Blazers. He was the 1978 Rookie of the Year, a six time All-Star and a 1976 Olympic gold medalist. The Suns retired his No. 6, and he entered the Naismith Hall of Fame in 2024" },
  { name: "Trevor Cooney", classOf: 2011, league: "Overseas, G League", detail: "Syracuse, 2011 to 2016: 1,437 points, 281 threes and two Final Fours. Then Baskonia (Spain), Rasta Vechta (Germany), the Long Island Nets and Coruna (Spain)" },
  { name: "Deon Jones", classOf: 2011, league: "Overseas", detail: "Towson, then Monmouth, where he scored 1,229 points and was All-MAAC. Then Earth Friends Tokyo Z (2016-17) and the Fukushima Firebonds (2017-18) in Japan" },
  { name: "Eric Ayala", league: "G League, overseas", detail: "Two seasons at Sanford, 2013-14 and 2014-15, then Maryland from 2018 to 2022. Since then Keflavik (Iceland), San German (Puerto Rico), the Rio Grande Valley Vipers, the Capital City Go-Go and Mets de Guaynabo" },
  { name: "Mikey Dixon", classOf: 2016, league: "Overseas", detail: "Quinnipiac, St. John's, Grand Canyon and Idaho. MAAC Rookie of the Year in 2017. Signed with Etha Engomis in Cyprus in August 2022" },
  { name: "Jyare Davis", classOf: 2020, league: "Overseas", detail: "Providence, Delaware and Syracuse. His first pro season was 2025-26 with SC Derby in Podgorica, Montenegro" },
  { name: "Will Sheridan", classOf: 2003, league: "Overseas", detail: "Villanova, 2003 to 2007: 133 games and 673 points. Then professional basketball in Italy" },
  { name: "Marcus Thompson", classOf: 1985, league: "Overseas", detail: "Brown, class of 1989: 1,328 points and first team All-Ivy as a senior captain. Then professional basketball in Portugal" },
];

// All time greats, newest class first, then the two coaches who won the most here.
export const greats = [
  { name: "Jayden Taylor", classOf: 2025, honors: ["Delaware Player of the Year, 2025 (DSBA and MaxPreps)", "First team All state, 2025", "235 rebounds and 62 blocks in 2024-25"], note: "Averaged 13.5 points, 10.7 rebounds and 2.8 blocks for the 2025 state champions. Now at Delaware." },
  { name: "Khareem Hart", classOf: 2025, honors: ["Third team All state, 2025", "330 points in 2024-25"], note: "Scored 15 in the 2025 state final. Now at Goldey-Beacom." },
  { name: "Nnanna Njoku", classOf: 2021, honors: ["Delaware Player of the Year, 2021 (DSBA, Gatorade and MaxPreps)", "First team All state, 2019, 2020 and 2021", "1,178 points", "State champion, 2019 and 2021"], note: "Averaged 20.7 points, 8.8 rebounds and 1.8 blocks as a senior. Played at Villanova, then Delaware." },
  { name: "Brandon Dwyer", classOf: 2021, honors: ["Honorable mention All state, 2021", "State champion, 2019 and 2021"], note: "Won the three point shootout at the City of Palms Classic in Florida in the 2019-20 season. Played at La Salle and Florida Gulf Coast." },
  { name: "Jyare Davis", classOf: 2020, honors: ["First team All state four times, 2017 to 2020", "Gatorade Delaware Player of the Year, 2019", "MaxPreps Delaware Player of the Year, 2020", "More than 1,700 points"], note: "Scored the go ahead basket with 29.9 seconds left in the 2019 state final." },
  { name: "Corey Perkins", classOf: 2020, honors: ["Third team All state, 2019"], note: "Point guard of the 2019 champions. His layup sealed the final. He then played five seasons and 113 games for Stan Waterman at Delaware State." },
  { name: "Hassan Perkins", classOf: 2020, honors: ["Honorable mention All state, 2018 and 2019"], note: "His steal set up the last basket of the 2019 state final. He finished his college career at Coppin State in 2025-26." },
  { name: "Connor Rufo", classOf: 2017, honors: ["Second team All conference as a senior"], note: "Averaged 10 points, six rebounds and four assists as a senior, then played two seasons at Delaware." },
  { name: "Mikey Dixon", classOf: 2016, honors: ["Delaware Player of the Year, 2016", "1,483 points", "39 points against Delcastle in 2015, the highest game found", "State champion, 2016"], note: "" },
  { name: "Todd Hughes", classOf: 2014, honors: ["First team All state, 2014", "1,000 point scorer", "MVP of the Elmira Holiday Inn Classic, December 2012"], note: "Played at Delaware State, with a high of 25 points against Howard on January 12, 2015." },
  { name: "Anthony Mosley", classOf: 2014, honors: ["Second team All state, 2014", "All state twice"], note: "A freshman on the 2010-11 state champions. A guard at Delaware." },
  { name: "Sabri Thompson", classOf: 2013, honors: ["Delaware Player of the Year, 2013", "Gatorade Delaware Player of the Year, 2013", "First team All state, 2012 and 2013", "State champion, 2011 and 2012"], note: "Played at Northwestern State. Now back at Sanford as a coach." },
  { name: "Khallid Hart", classOf: 2012, honors: ["DSBA Delaware Player of the Year, 2012", "State tournament MVP, 2012", "State champion, 2010, 2011 and 2012", "1,131 points"], note: "Scored 1,879 points at Marist. Now the Sanford head coach." },
  { name: "Trevor Cooney", classOf: 2011, honors: ["School scoring leader, 1,826 points", "Delaware Player of the Year, 2010", "First team All state, 2010 and 2011", "State champion, 2010 and 2011"], note: "Scored 18 in the 2011 state final and made the pass for the shot that won it." },
  { name: "Deon Jones", classOf: 2011, honors: ["Delaware Player of the Year, 2011", "First team All state, 2011", "1,017 points in three seasons", "State champion, 2010 and 2011"], note: "Hit the three at the buzzer that won the 2011 state final, 60-58." },
  { name: "Will Sheridan", classOf: 2003, honors: ["Gatorade Delaware Player of the Year, 2002", "State Player of the Year, 2002", "MaxPreps all decade first team, 2000 to 2009", "Delaware Basketball Hall of Fame, 2021"], note: "Averaged 20 points, 12 rebounds and 5 blocks as a junior in 2001-02." },
  { name: "Tyson Waterman", classOf: 1995, honors: ["1,461 points at Winthrop", "First team All-Big South twice", "No. 41 retired by Winthrop", "Winthrop Hall of Fame, 2007"], note: "Now an assistant coach at UCF." },
  { name: "Kenny Mitchell", classOf: 1993, honors: ["Led NCAA Division I in assists, 1996-97"], note: "At Dartmouth he averaged 7.8 assists in 1996-97, the most in the country, and finished with 640 points and 460 assists in 100 games." },
  { name: "Ralph Blalock", classOf: 1992, honors: ["Gatorade Delaware Player of the Year, 1992"], note: "Sanford won its second straight state title that season." },
  { name: "Mark Harris", honors: ["Conference Player of the Year, 1986", "All state, 1986"], note: "" },
  { name: "Marcus Thompson", classOf: 1985, honors: ["All state twice", "All conference three times"], note: "Now the head coach of the Sanford girls, with 400 career wins as of January 2026." },
  { name: "Walter Davis", classOf: 1973, honors: ["All state, 1973", "31.7 points a game in 1972-73"], note: "A post graduate forward from North Carolina who played one season at Sanford, the undefeated 1972-73 team." },
  { name: "Stan Waterman", pos: "Head coach, 1991-92 to 2020-21", honors: ["571 wins in 30 seasons", "Eight state titles, ten state finals", "Delaware Coach of the Year, 2000", "Tubby Raymond Award, 2016", "USA Basketball gold medals as an assistant, 2017 and 2018"], note: "Won the state title in his first season, 1992, and in his last, 2021, then left for Delaware State University. The floor at Sanford has been Stan Waterman Court since September 24, 2016." },
  { name: "Gil Jackson", pos: "Head coach, 1981-82 to 1988-89", honors: ["First state title, 1986", "Seven straight conference titles, 1983 to 1989", "Delaware Basketball Hall of Fame, 2013"], note: "Left for Penn in 1989 and was later the head coach at Howard University." },
];

// Sanford Athletic Hall of Fame, started September 23, 2017: the basketball names and teams.
export const hall = [
  { name: "The 1985-86 team", role: "Sanford's first state champions", inducted: 2017 },
  { name: "Chip Mayo", role: "Former athletic director", inducted: 2017 },
  { name: "James Collins", role: "Class of 1943", inducted: 2017 },
  { name: "The 1990-91 and 1991-92 teams", role: "State champions two years running", inducted: 2023 },
  { name: "Jeff Crowell", role: "Class of 1974. A captain, and a teammate of Walter Davis on the undefeated 1972-73 team", inducted: 2024 },
  { name: "Marcus Thompson", role: "Class of 1985", inducted: 2025 },
  { name: "The 2010-11 team", role: "State champions, 23-2", inducted: 2026 },
];

// Everyone a college roster or the school ties to a college team, newest class first (the Next Level page).
// Class years of Rufo and Walsh are worked out from their college years. Ayala and Evans: class year not printed.
export const played = [
  { name: "Jayden Taylor", classOf: 2025, school: "Delaware" },
  { name: "Khareem Hart", classOf: 2025, school: "Goldey-Beacom" },
  { name: "Stephen Conway", classOf: 2025, school: "Moravian" },
  { name: "Sean Forrest", classOf: 2023, school: "King's College (PA)" },
  { name: "Nnanna Njoku", classOf: 2021, school: "Villanova, Delaware" },
  { name: "Brandon Dwyer", classOf: 2021, school: "La Salle, Florida Gulf Coast" },
  { name: "Jyare Davis", classOf: 2020, school: "Providence, Delaware, Syracuse" },
  { name: "Corey Perkins", classOf: 2020, school: "Delaware State" },
  { name: "Hassan Perkins", classOf: 2020, school: "Butler CC, Hagerstown CC, Maryland Eastern Shore, Coppin State" },
  { name: "Eric Ayala", school: "Maryland" },
  { name: "Kyle Evans", school: "Saint Vincent" },
  { name: "Connor Rufo", classOf: 2017, school: "Delaware" },
  { name: "Jacob Walsh", classOf: 2017, school: "Arcadia" },
  { name: "Mikey Dixon", classOf: 2016, school: "Quinnipiac, St. John's, Grand Canyon, Idaho" },
  { name: "Todd Hughes", classOf: 2014, school: "Delaware State" },
  { name: "Anthony Mosley", classOf: 2014, school: "Delaware" },
  { name: "Sabri Thompson", classOf: 2013, school: "Northwestern State" },
  { name: "Austin Ford", classOf: 2013, school: "Saint Vincent" },
  { name: "Khallid Hart", classOf: 2012, school: "Marist" },
  { name: "Trevor Cooney", classOf: 2011, school: "Syracuse" },
  { name: "Deon Jones", classOf: 2011, school: "Towson, Monmouth" },
  { name: "Howard Blake", classOf: 2011, school: "Cabrini" },
  { name: "Will Sheridan", classOf: 2003, school: "Villanova" },
  { name: "Tyson Waterman", classOf: 1995, school: "Winthrop" },
  { name: "Kenny Mitchell", classOf: 1993, school: "Dartmouth" },
  { name: "Marcus Thompson", classOf: 1985, school: "Brown" },
  { name: "Walter Davis", classOf: 1973, school: "North Carolina" },
];

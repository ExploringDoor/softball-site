// RECORD BOOK
// Every row is from the NIAA Boys Basketball Record Book (updated May 22, 2026), the state
// association's own list of verified marks. It ranks players and teams across all of
// Nevada, so each row says where the Gorman mark stands in the state. Honors rows give
// their own source in REPORT.md (MaxPreps, Las Vegas Sun, college bios).
//   label, value, holder, when, note

export const records = [
  { group: "Program", rows: [
    { label: "State championships", value: "24", holder: "Bishop Gorman", when: "1962 to 2025", note: "Most in Nevada, all classes. Next: 17" },
    { label: "Consecutive state championships", value: "9", holder: "Bishop Gorman", when: "2012 to 2020", note: "Nevada record. Matches the national record" },
    { label: "Consecutive wins", value: "43", holder: "Bishop Gorman", when: "2020 to 2022", note: "Tied for fifth longest in Nevada history" },
    { label: "Points in a season", value: "2,586", holder: "2014-15 Gaels", when: "2014-15", note: "Second most in Nevada history" },
    { label: "Points in a season", value: "2,414", holder: "2021-22 Gaels", when: "2021-22", note: "Ninth most in Nevada history, in 31 games" },
    { label: "Points in a game, both teams", value: "223", holder: "Bishop Gorman 113, Rancho 110", when: "1987", note: "Third most in Nevada history" },
    { label: "Points in a two game state tournament", value: "169", holder: "2011-12 Gaels", when: "2012", note: "State tournament record for the top class" },
    { label: "Three pointers in a two game state tournament", value: "20", holder: "2016-17 Gaels", when: "2017", note: "State tournament record for the top class" },
  ]},
  { group: "Career", rows: [
    { label: "Points", value: "2,348", holder: "Shabazz Muhammad", when: "2009 to 2012", note: "Ninth in Nevada history, fifth in the top classes" },
    { label: "Assists", value: "708", holder: "Noah Robotham", when: "2011 to 2014", note: "Record for Nevada's top classes" },
    { label: "Rebounds", value: "1,097", holder: "Stephen Zimmerman", when: "2012 to 2015", note: "Fifth in Nevada history, second in the top classes" },
    { label: "Rebounds", value: "914", holder: "Chase Jeter", when: "2013 to 2015", note: "Fourth in the top classes" },
    { label: "Blocked shots", value: "350", holder: "Stephen Zimmerman", when: "2012 to 2015", note: "Nevada record, all classes" },
    { label: "Blocked shots", value: "268", holder: "Isaiah Cottrell", when: "2017 to 2020", note: "Second in Nevada history" },
    { label: "Blocked shots", value: "238", holder: "Zach Collins", when: "Through 2016", note: "Fifth in Nevada history. The NIAA notes the total may be incomplete" },
  ]},
  { group: "Single season", rows: [
    { label: "Blocked shots", value: "198", holder: "Zach Collins", when: "2015-16", note: "Nevada record, all classes, in 31 games" },
    { label: "Blocked shots", value: "148", holder: "Stephen Zimmerman", when: "2012-13", note: "Fourth in Nevada history" },
    { label: "Blocked shots", value: "136", holder: "Isaiah Cottrell", when: "2018-19", note: "Sixth in Nevada history" },
    { label: "Blocked shots", value: "132", holder: "Isaiah Cottrell", when: "2017-18", note: "Seventh in Nevada history" },
    { label: "Rebounds", value: "435", holder: "Zach Collins", when: "2015-16", note: "Third in Nevada history, second in the top classes" },
    { label: "Rebounds", value: "369", holder: "Stephen Zimmerman", when: "2012-13", note: "Ninth in the top classes" },
    { label: "Assists", value: "268", holder: "Richie Thornton", when: "2014-15", note: "Fifth in Nevada history, second in the top classes" },
    { label: "Assists", value: "247", holder: "Johnathan Loyd", when: "2009-10", note: "Ninth in Nevada history" },
    { label: "Assists", value: "229", holder: "Marcus Lawrence", when: "2004-05", note: "Sixth in the top classes" },
    { label: "Assists", value: "227", holder: "Noah Robotham", when: "2013-14", note: "Tied for seventh in the top classes" },
    { label: "Assists", value: "223", holder: "Gio Guzman", when: "2011-12", note: "Tenth in the top classes" },
  ]},
  { group: "Single game", rows: [
    { label: "Blocked shots", value: "12", holder: "Zach Collins", when: "Feb. 17, 2016", note: "vs Cimarron-Memorial. Tied for third in Nevada history" },
    { label: "Free throws made, state tournament", value: "19", holder: "C.J. Watson", when: "2002", note: "State final vs Cheyenne. Tournament record for the top class" },
    { label: "Points, state tournament", value: "40", holder: "Mike Hastings", when: "1963", note: "On the NIAA state tournament scoring list" },
  ]},
  { group: "Coaching", rows: [
    { label: "Career wins, Nevada boys coaches", value: "620", holder: "Grant Rice", when: "2001-02 to 2025-26", note: "Nevada record. 620-130 through 2025-26" },
    { label: "State championships, Nevada boys coaches", value: "15", holder: "Grant Rice", when: "2002 to 2025", note: "Nevada record" },
  ]},
  { group: "McDonald's All Americans", rows: [
    { label: "McDonald's All American", value: "2012", holder: "Shabazz Muhammad", when: "2012", note: "Game MVP. Naismith High School Player of the Year" },
    { label: "McDonald's All American", value: "2015", holder: "Chase Jeter", when: "2015" },
    { label: "McDonald's All American", value: "2015", holder: "Stephen Zimmerman", when: "2015" },
    { label: "McDonald's All American", value: "2016", holder: "Zach Collins", when: "2016" },
    { label: "McDonald's All American", value: "2017", holder: "Chuck O'Bannon Jr.", when: "2017" },
  ]},
  { group: "Nevada players of the year", rows: [
    { label: "Nevada state player of the year", value: "1987", holder: "Matt Othick", when: "1987" },
    { label: "Nevada state player of the year", value: "1988", holder: "Matt Othick", when: "1988" },
    { label: "Gatorade Nevada Player of the Year", value: "2001", holder: "C.J. Watson", when: "2001" },
    { label: "Gatorade Nevada Player of the Year", value: "2002", holder: "C.J. Watson", when: "2002" },
    { label: "Gatorade Nevada Player of the Year", value: "2006", holder: "Marcus Lawrence", when: "2006" },
    { label: "Gatorade Nevada Player of the Year", value: "2010", holder: "Johnathan Loyd", when: "2010" },
    { label: "Gatorade Nevada Player of the Year", value: "2011", holder: "Shabazz Muhammad", when: "2011" },
    { label: "Gatorade Nevada Player of the Year", value: "2012", holder: "Shabazz Muhammad", when: "2012" },
    { label: "Gatorade Nevada Player of the Year", value: "2014", holder: "Noah Robotham", when: "2014" },
    { label: "Gatorade Nevada Player of the Year", value: "2015", holder: "Chase Jeter", when: "2015" },
    { label: "Gatorade Nevada Player of the Year", value: "2018", holder: "Jamal Bey", when: "2018" },
    { label: "Gatorade Nevada Player of the Year", value: "2022", holder: "Darrion Williams", when: "2022" },
    { label: "MaxPreps Nevada Player of the Year", value: "2025", holder: "Nick Jefferson", when: "2025" },
  ]},
];

export const recordsNote = "Team, career, season and game marks are from the NIAA Boys Basketball Record Book, last updated May 22, 2026. The NIAA lists only marks that were submitted and verified, so this is the state's view of Gorman's records, not a full school record book.";

// 1,000 POINT CLUB: no published list was found, so the page is switched off.
export const thousand = [];

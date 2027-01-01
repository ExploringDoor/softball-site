// RECORD BOOK. Every row is from research/data.json (records) with its source there.
// The school has not printed a record book on any page read. So the lists say what they cover:
// "since 2005-06" rows are counted from the MaxPreps game lists with double listings taken out,
// and "highest found" means the highest a source prints, not a claim that nothing was higher.

export const records = [
  { group: "Program", rows: [
    { label: "State championships", value: "11", holder: "The most of any boys program in Delaware", when: "1986 to 2025", note: "1986, 1991, 1992, 2002, 2010, 2011, 2012, 2016, 2019, 2021, 2025" },
    { label: "State finals", value: "13", holder: "11 won, 2 lost", when: "1986 to 2025", note: "lost to Christiana in 2007 and Howard in 2013" },
    { label: "Straight state titles", value: "3", holder: "Sanford", when: "2010, 2011 and 2012", note: "the longest run on the DIAA list of champions, which starts in 1970" },
    { label: "Straight conference titles", value: "21", holder: "Sanford", when: "1983 to 2003", note: "printed in December 2003" },
    { label: "Perfect season", value: "19-0", holder: "Sanford", when: "1972-73" },
    { label: "Boys and girls state champions in one season", holder: "Sanford, the first Delaware school to do it", when: "2010, and again in 2011" },
    { label: "Head coach wins", value: "571", holder: "Stan Waterman", when: "1992 to 2021", note: "30 seasons, eight state titles, ten finals" },
    { label: "Most dominant Delaware program of the decade", holder: "Sanford, 325 points to 199 for second place", when: "2010 to 2019", note: "MaxPreps, May 2020" },
  ]},
  { group: "Since 2005-06, from the game lists", rows: [
    { label: "Record", value: "375-104", holder: "Sanford", when: "2005-06 through 2025-26" },
    { label: "Conference record", value: "159-13", holder: "Sanford", when: "2005-06 through 2025-26" },
    { label: "Longest winning streak", value: "25", holder: "Sanford", when: "Feb. 19, 2011 to Feb. 16, 2012" },
    { label: "Longest conference winning streak", value: "39", holder: "Sanford", when: "Jan. 7, 2017 to Jan. 26, 2021" },
    { label: "Biggest win", value: "79-20", holder: "Sanford", when: "Feb. 4, 2014", note: "vs Caravel, by 59" },
    { label: "Most points in a game", value: "94", holder: "Sanford", when: "Dec. 4, 2010", note: "94-74 vs Cape Henlopen" },
    { label: "Fewest points allowed", value: "12", holder: "Sanford", when: "Jan. 26, 2012", note: "47-12 vs St. Mark's" },
    { label: "Wins in a season", value: "24", holder: "Sanford", when: "2006-07", note: "24-5" },
    { label: "Best record", value: "23-1", holder: "Sanford", when: "2009-10 and 2011-12" },
  ]},
  { group: "Career points", rows: [
    { value: "1,826", holder: "Trevor Cooney", when: "2007 to 2011", note: "119 games. Syracuse calls him the leading scorer in school history" },
    { holder: "Jyare Davis", when: "2017 to 2020", note: "more than 1,700, per Syracuse and Delaware. No exact total is printed" },
    { value: "1,483", holder: "Mikey Dixon", when: "to 2016", note: "93 games on MaxPreps" },
    { value: "1,178", holder: "Nnanna Njoku", when: "2018 to 2021", note: "four seasons" },
    { value: "1,131", holder: "Khallid Hart", when: "2009 to 2012", note: "126, 270, 351 and 384 by season" },
    { value: "1,017", holder: "Deon Jones", when: "2009 to 2011", note: "three seasons and 72 games at Sanford" },
  ]},
  { group: "Career", rows: [
    { label: "First team All state selections", value: "4", holder: "Jyare Davis", when: "2017 to 2020", note: "the first Delaware boy picked four times, per his college biographies" },
    { label: "State titles as a player", value: "3", holder: "Khallid Hart", when: "2010 to 2012" },
    { label: "Head coach, first twelve seasons", value: "237-56", holder: "Stan Waterman", when: "1992 to 2003", note: "printed in a December 2003 tournament program" },
  ]},
  { group: "Single season", rows: [
    { label: "Scoring average", value: "31.7", holder: "Walter Davis", when: "1972-73", note: "603 points in 19 games" },
    { label: "Scoring average, since 2005-06", value: "26.0", holder: "Mikey Dixon", when: "2015-16", note: "per MaxPreps. St. John's and Grand Canyon print 27.1" },
    { label: "Scoring average", value: "21.6", holder: "Mikey Dixon", when: "2014-15" },
    { label: "Scoring average", value: "20.7", holder: "Nnanna Njoku", when: "2020-21", note: "with 8.8 rebounds and 1.8 blocks" },
    { label: "Scoring average as a freshman", value: "20.5", holder: "Jyare Davis", when: "2016-17" },
    { label: "Points, rebounds and blocks a game", holder: "Will Sheridan", when: "2001-02", note: "20 points, 12 rebounds and 5 blocks as a junior, per Villanova" },
    { label: "Points, the most on MaxPreps since 2005-06", value: "448", holder: "Trevor Cooney", when: "2007-08", note: "18.7 a game as a freshman" },
    { label: "Points", value: "384", holder: "Khallid Hart", when: "2011-12", note: "24 games, 16.0 a game" },
    { label: "Points", value: "330", holder: "Khareem Hart", when: "2024-25", note: "14.3 a game for the state champions" },
    { label: "Rebounds", value: "235", holder: "Jayden Taylor", when: "2024-25", note: "10.7 a game" },
    { label: "Blocks", value: "62", holder: "Jayden Taylor", when: "2024-25", note: "2.8 a game" },
    { label: "Assists, by a current player", value: "104", holder: "A'Zir Ellegood", when: "2024-25", note: "4.5 a game" },
  ]},
  { group: "Single game", rows: [
    { label: "Points, the highest found", value: "39", holder: "Mikey Dixon", when: "2015", note: "vs Delcastle, the last game of the 2014-15 regular season" },
    { label: "Points", value: "29", holder: "Trevor Cooney", when: "Dec. 4, 2010", note: "vs Cape Henlopen" },
    { label: "Rebounds, the highest found", value: "22", holder: "Jayden Taylor", when: "Dec. 29, 2024", note: "with 20 points and 3 blocks vs Boys' Latin (MD)" },
    { label: "Points in a state final", value: "19", holder: "Khallid Hart", when: "March 10, 2012", note: "vs Newark" },
    { label: "Points in a state final", value: "18", holder: "Trevor Cooney", when: "March 12, 2011", note: "vs Red Lion Christian" },
  ]},
];

// 1,000 POINT CLUB: the eight a source confirms. The school has not printed a full list.
export const thousand = [
  { name: "Trevor Cooney", points: 1826, classOf: 2011, note: "School leader, per Syracuse." },
  { name: "Jyare Davis", points: null, atLeast: 1700, classOf: 2020, note: "More than 1,700, per Syracuse and Delaware. No exact total is printed. He passed 1,000 in 2018-19, per the school." },
  { name: "Mikey Dixon", points: 1483, classOf: 2016, note: "MaxPreps total, 93 games." },
  { name: "Nnanna Njoku", points: 1178, classOf: 2021, note: "Four year total printed by MaxPreps on March 15, 2021." },
  { name: "Khallid Hart", points: 1131, classOf: 2012, note: "Added from his four seasons on MaxPreps." },
  { name: "Deon Jones", points: 1017, classOf: 2011, note: "MaxPreps total, 72 games at Sanford." },
  { name: "Todd Hughes", points: null, classOf: 2014, note: "Honored at home on February 8, 2014 against Cape Henlopen." },
  { name: "Hassan Perkins", points: null, classOf: 2020, note: "Listed by the school with Jyare Davis for reaching 1,000 in 2018-19." },
];

// No source keeps a list of every scorer by season.
export const scorers = [];
export const scorersNote = "";

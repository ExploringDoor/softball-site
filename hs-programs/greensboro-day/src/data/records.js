// RECORD BOOK. Written by _work/convert2.py from research/data.json (records).
// The school prints no boys basketball record book: its For the Record page has swimming, track and cross country
// only. These are the team marks its releases and GreensboroSports.com print. No career, season or single game
// player record has been found, and no 1,000 point list.
export const recordsNote = "Team marks as the school's releases and GreensboroSports.com print them. The school's For the Record page lists records for swimming, track and cross country and none for basketball, so career, season and single game marks for players are not here yet. They go in as soon as the program supplies them.";

export const records = [
  { group: "Team seasons", rows: [
    { label: "Wins in a season", value: "36", holder: "2025-26 Bengals", when: "2025-26", note: "36-2. Passed the 35 wins of 1994-95" },
    { label: "30 win seasons", value: "20", holder: "Bengals", when: "Through 2025-26", note: "In the last 32 seasons, per the school" },
    { label: "20 win seasons in a row", value: "29", holder: "Bengals", when: "As printed Feb. 1, 2021" },
    { label: "State semifinals reached", value: "33", holder: "Bengals", when: "Through 2025-26", note: "In the last 38 years, per the school" },
    { label: "Wins a season under Coach Johnson", value: "25.65", holder: "Bengals", when: "Through 2025-26", note: "Over 49 seasons, per the school" },
  ]},
  { group: "Championships", rows: [
    { label: "State championships", value: "14", holder: "Bengals", when: "1989 to 2026", note: "Tied with New Hanover High School for the most in North Carolina, per the school" },
    { label: "State finals played", value: "23", holder: "Bengals", when: "1989 to 2026" },
    { label: "Conference championships", value: "32", holder: "Bengals", when: "1984 to 2026", note: "25 in the PACIS, 7 in the PTAC" },
    { label: "State championships in a row", value: "3", holder: "Bengals", when: "2017, 2018, 2019" },
    { label: "Seasons with the invitational, conference and state titles", value: "5", holder: "Bengals", when: "2005-06, 2016-17, 2022-23, 2024-25, 2025-26" },
  ]},
  { group: "Streaks", rows: [
    { label: "Wins to end a season", value: "17", holder: "2025-26 Bengals", when: "2025-26", note: "The last 10 by 16 points or more" },
    { label: "Holiday invitational wins in a row", value: "7", holder: "Bengals", when: "2011 to 2017", note: "A tournament record" },
    { label: "Holiday invitational games won in a row", value: "23", holder: "Bengals", when: "2011 to 2018", note: "From the 2011 tournament to the 2018 final" },
  ]},
  { group: "Head coach", rows: [
    { label: "Most wins by a North Carolina high school coach", holder: "Freddy Johnson", when: "Since Jan. 7, 2012", note: "Win 819, 87-47 at Providence Day, passed Harvey Reid of Wilson Fike" },
    { label: "Fourth all time among boys coaches", value: "1,275", holder: "Freddy Johnson", when: "Through Dec. 23, 2026", note: "1,275-336 per MaxPreps, the day he passed Morgan Wootten" },
    { label: "Seasons as head coach", value: "50", holder: "Freddy Johnson", when: "1977-78 to 2026-27" },
  ]},
  { group: "Retired jerseys", rows: [
    { label: "No. 30", holder: "Wayne Robinson", when: "Class of 1976", note: "Retired March 15, 1976" },
    { label: "No. 55", holder: "Thomas Roberts", when: "Class of 1989" },
    { label: "No. 12", holder: "Justin Gainey", when: "Class of 1996", note: "Retired Feb. 20, 1998" },
  ]},
];

export const thousandSub = "";
export const thousandNote = "";
export const thousand = [];
export const scorers = [];
export const scorersNote = "";

// The three jerseys on the Wall of Fame in the Dillard Athletic Center.
export const retiredJerseys = [
  { num: "30", name: "Wayne Robinson", classOf: 1976, retired: "March 15, 1976", text: "Went on to Virginia Tech, where he scored 1,283 points, and was picked 31st overall in the 1980 NBA Draft. Played 81 games for the Detroit Pistons in 1980-81." },
  { num: "55", name: "Thomas Roberts", classOf: 1989, retired: "", text: "Conference player of the year in 1987, 1988 and 1989, MVP of the 1987 Little Four, and a senior on the 1989 team that won the first state championship. Scored 1,765 points at William and Mary." },
  { num: "12", name: "Justin Gainey", classOf: 1996, retired: "Feb. 20, 1998", text: "NCISAA, PACIS and All-Guilford player of the year in 1995 and 1996, both state championship seasons. Head coach at NC State since the spring of 2026." },
];

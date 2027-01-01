// CHAMPIONSHIPS. Written by _work/convert2.py.
// Only the five state titles are a complete, printed count (MHSAA record book and the school's own list), so only
// that level stands in big type. League, regional and district rows are the years a source ties to a title:
// the levels are marked minor so the site lists their years and never prints their count as a total.
//   short on a state title is its class: the banner prints it in place of the word State.
export const levels = [
  {"key": "state", "label": "State Champions", "short": "State", "plural": "state championships", "one": "state championship"},
  {"key": "league", "label": "League Champions", "short": "League", "plural": "league titles", "one": "league title", "minor": true, "note": "The years from 1959 to 2008 and 2021 are read from the League Champs wall in the gym, as it shows behind the team in the school's own team photo, and only where a year can be read in full. The coach confirms this list before it is final. More years are painted on that wall, hidden by the backboards or outside the picture, so the list is not complete. 2020, 2022, 2024 and 2025 are the Catholic League titles the MHSAA and MaxPreps report."},
  {"key": "regional", "label": "Regional Champions", "short": "Regional", "plural": "regional titles", "one": "regional title", "minor": true, "note": "The years a source ties to a regional title. The real count is higher: the MHSAA credits George Porritt's teams alone with six. 2019 is not listed: the coach's table in the MHSAA's 2025 finals program codes a regional title for 2018-19, but the results on record show a regional loss at Howell that season."},
  {"key": "district", "label": "District Champions", "short": "District", "plural": "district titles", "one": "district title", "minor": true, "note": "The years a source ties to a district title. The real count is higher: the MHSAA credits George Porritt's teams with 12 and the school credits Rev. John Rakoczy's with 11."},
];

export const titles = [
  {"year": 1933, "season": "1932-33", "level": "state", "coach": "Rev. Andrew Wotta", "opponent": "Boyne City", "score": "32-8", "short": "Class C", "note": "Class C, Lower Peninsula"},
  {"year": 1959, "season": "1958-59", "level": "league", "note": "League Champs wall"},
  {"year": 1962, "season": "1961-62", "level": "league", "note": "League Champs wall"},
  {"year": 1965, "season": "1964-65", "level": "league", "note": "League Champs wall"},
  {"year": 1966, "season": "1965-66", "level": "league", "note": "League Champs wall"},
  {"year": 1967, "season": "1966-67", "level": "league", "note": "League Champs wall"},
  {"year": 1968, "season": "1967-68", "level": "league", "note": "League Champs wall"},
  {"year": 1969, "season": "1968-69", "level": "league", "note": "League Champs wall"},
  {"year": 1970, "season": "1969-70", "level": "league", "note": "League Champs wall"},
  {"year": 1978, "season": "1977-78", "level": "state", "coach": "Bob Shoemaker", "opponent": "Detroit St. Martin dePorres", "score": "67-52", "short": "Class D"},
  {"year": 1982, "season": "1981-82", "level": "state", "coach": "Bob Shoemaker", "opponent": "Reed City", "score": "76-48", "short": "Class C"},
  {"year": 1989, "season": "1988-89", "level": "league", "note": "League Champs wall"},
  {"year": 1995, "season": "1994-95", "level": "league", "note": "League Champs wall"},
  {"year": 1996, "season": "1995-96", "level": "league", "note": "League Champs wall"},
  {"year": 1997, "season": "1996-97", "level": "league", "note": "League Champs wall"},
  {"year": 1999, "season": "1998-99", "level": "league", "note": "League Champs wall"},
  {"year": 2000, "season": "1999-00", "level": "state", "coach": "George Porritt", "opponent": "Flint Beecher", "score": "62-59", "site": "Michigan State University", "date": "2000-03-25", "record": "28-0", "short": "Class B"},
  {"year": 2000, "season": "1999-00", "level": "league", "coach": "George Porritt", "note": "League Champs wall"},
  {"year": 2000, "season": "1999-00", "level": "regional", "coach": "George Porritt", "opponent": "Detroit Renaissance", "score": "79-64", "record": "28-0"},
  {"year": 2001, "season": "2000-01", "level": "league", "note": "League Champs wall"},
  {"year": 2002, "season": "2001-02", "level": "league", "note": "League Champs wall"},
  {"year": 2004, "season": "2003-04", "level": "league", "note": "League Champs wall"},
  {"year": 2006, "season": "2005-06", "level": "league", "coach": "George Porritt", "note": "League Champs wall"},
  {"year": 2006, "season": "2005-06", "level": "regional", "coach": "George Porritt", "opponent": "Canton", "score": "61-52", "date": "2006-03-16", "record": "18-4"},
  {"year": 2006, "season": "2005-06", "level": "district", "coach": "George Porritt", "opponent": "Harrison", "score": "71-51", "date": "2006-03-10", "record": "18-4"},
  {"year": 2007, "season": "2006-07", "level": "league", "coach": "George Porritt", "note": "League Champs wall"},
  {"year": 2007, "season": "2006-07", "level": "district", "coach": "George Porritt", "opponent": "North Farmington", "score": "71-43", "date": "2007-03-09", "record": "22-3"},
  {"year": 2008, "season": "2007-08", "level": "league", "coach": "George Porritt", "note": "League Champs wall"},
  {"year": 2008, "season": "2007-08", "level": "regional", "coach": "George Porritt", "opponent": "Brighton", "score": "87-56", "date": "2008-03-05", "record": "19-6"},
  {"year": 2008, "season": "2007-08", "level": "district", "coach": "George Porritt", "opponent": "North Farmington", "score": "62-54", "date": "2008-02-29", "record": "19-6"},
  {"year": 2009, "season": "2008-09", "level": "district", "coach": "George Porritt", "opponent": "North Farmington", "score": "50-45", "date": "2009-03-13", "record": "14-9"},
  {"year": 2011, "season": "2010-11", "level": "regional", "coach": "George Porritt", "opponent": "Detroit Catholic Central", "score": "49-48", "date": "2011-03-16", "record": "15-10"},
  {"year": 2011, "season": "2010-11", "level": "district", "coach": "George Porritt", "opponent": "North Farmington", "score": "43-38", "date": "2011-03-11", "record": "15-10"},
  {"year": 2012, "season": "2011-12", "level": "regional", "coach": "George Porritt", "opponent": "Detroit Catholic Central", "score": "48-46", "date": "2012-03-14", "record": "14-11"},
  {"year": 2012, "season": "2011-12", "level": "district", "coach": "George Porritt", "opponent": "Farmington", "score": "42-40", "date": "2012-03-09", "record": "14-11"},
  {"year": 2014, "season": "2013-14", "level": "district", "coach": "George Porritt", "opponent": "Walled Lake Western", "score": "50-41", "date": "2014-03-07", "record": "13-11"},
  {"year": 2018, "season": "2017-18", "level": "district", "coach": "Todd Covert", "opponent": "Waterford Mott", "score": "51-38", "date": "2018-03-09", "record": "15-8"},
  {"year": 2019, "season": "2018-19", "level": "district", "coach": "Todd Covert", "opponent": "Bloomfield Hills", "score": "50-41", "date": "2019-03-01", "record": "15-8"},
  {"year": 2020, "season": "2019-20", "level": "league", "coach": "Todd Covert", "opponent": "U-D Jesuit", "score": "61-54", "date": "2020-02-29", "record": "21-1"},
  {"year": 2021, "season": "2020-21", "level": "league", "coach": "Todd Covert", "note": "League Champs wall"},
  {"year": 2021, "season": "2020-21", "level": "regional", "coach": "Todd Covert", "record": "14-1"},
  {"year": 2021, "season": "2020-21", "level": "district", "coach": "Todd Covert", "record": "14-1"},
  {"year": 2022, "season": "2021-22", "level": "league", "coach": "Todd Covert", "opponent": "Detroit Catholic Central", "score": "68-48", "date": "2022-02-26", "record": "20-5"},
  {"year": 2022, "season": "2021-22", "level": "regional", "coach": "Todd Covert", "opponent": "Hamtramck", "score": "83-72", "date": "2022-03-16", "record": "20-5"},
  {"year": 2022, "season": "2021-22", "level": "district", "coach": "Todd Covert", "opponent": "Brother Rice", "score": "63-40", "date": "2022-03-11", "record": "20-5"},
  {"year": 2023, "season": "2022-23", "level": "regional", "coach": "Todd Covert", "opponent": "North Farmington", "score": "56-44", "date": "2023-03-15", "record": "16-11"},
  {"year": 2023, "season": "2022-23", "level": "district", "coach": "Todd Covert", "opponent": "Brother Rice", "score": "57-50", "date": "2023-03-10", "record": "16-11"},
  {"year": 2024, "season": "2023-24", "level": "state", "coach": "Todd Covert", "opponent": "North Farmington", "score": "63-52", "site": "Breslin Center, East Lansing", "date": "2024-03-16", "record": "27-1", "short": "Division 1"},
  {"year": 2024, "season": "2023-24", "level": "league", "coach": "Todd Covert", "opponent": "Brother Rice", "score": "58-55", "date": "2024-02-17", "record": "27-1"},
  {"year": 2024, "season": "2023-24", "level": "regional", "coach": "Todd Covert", "opponent": "Grand Blanc", "score": "65-40", "date": "2024-03-07", "record": "27-1"},
  {"year": 2024, "season": "2023-24", "level": "district", "coach": "Todd Covert", "opponent": "West Bloomfield", "score": "60-36", "date": "2024-03-01", "record": "27-1"},
  {"year": 2025, "season": "2024-25", "level": "league", "coach": "Todd Covert", "opponent": "U-D Jesuit", "score": "58-57", "date": "2025-02-14", "record": "20-7"},
  {"year": 2025, "season": "2024-25", "level": "regional", "coach": "Todd Covert", "opponent": "Waterford Mott", "score": "54-37", "date": "2025-03-06", "record": "20-7"},
  {"year": 2025, "season": "2024-25", "level": "district", "coach": "Todd Covert", "opponent": "West Bloomfield", "score": "69-44", "date": "2025-02-28", "record": "20-7"},
];

// Deep runs that did not end with a banner.
export const deepRuns = [
  {"year": 1919, "what": "State runner-up", "note": "Before the MHSAA tournament. The school's list marks it non-MHSAA."},
  {"year": 1930, "what": "Class B final", "note": "Lost to Negaunee 31-25."},
  {"year": 1972, "what": "Class C semifinal", "note": "Lost to Shelby, which finished 24-0."},
  {"year": 1994, "what": "Class C final", "note": "Tied 83-83 with 6.6 seconds left in overtime. Grandville Calvin Christian scored at the buzzer, 85-83."},
  {"year": 2006, "what": "Class A semifinal", "note": "Lost to Okemos 57-56."},
  {"year": 2008, "what": "Class A quarterfinal", "note": "Lost to Romulus 54-48."},
  {"year": 2011, "what": "Quarterfinal", "note": "Lost to Bay City Western 60-49."},
  {"year": 2012, "what": "Class A quarterfinal", "note": "Lost to Saginaw 62-42."},
  {"year": 2021, "what": "Quarterfinal", "note": "Lost at Grand Blanc 58-53."},
  {"year": 2022, "what": "Quarterfinal", "note": "Lost to Warren De La Salle 50-48."},
  {"year": 2023, "what": "Division 1 semifinal", "note": "Lost to Muskegon 65-42. The first semifinal since 2006."},
  {"year": 2025, "what": "Division 1 semifinal", "note": "Lost to East Lansing 51-44 as the defending champion."},
];

// One line under the lists on the Championships page.
export const titlesNote = "State championships are complete: the MHSAA record book and the school's own list print the same five years. The other lists hold only the years a source ties to a title, so no count is printed for them. The MHSAA credits George Porritt's teams with 10 Catholic League Central titles, six league championships, 12 district titles and six regional titles, and the school credits Rev. John Rakoczy's with 11 league titles, one Catholic League C-D championship, 11 district trophies and one regional title.";

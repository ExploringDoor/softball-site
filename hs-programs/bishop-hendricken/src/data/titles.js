// CHAMPIONSHIPS. Written by _work/convert.py from research/data.json.
// Banners: 21 state titles, 1 New England title, 2 Division I playoff titles. First place finishes in the
// division (28, ties included, worked out from the standings) are listed apart in firstPlace and never
// counted as championships.
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "newengland", label: "New England Champions", short: "New England", word: "Champions", plural: "New England championships", one: "New England championship" },
  { key: "divplayoff", label: "Division I Playoff Champions", short: "Division I", word: "Playoff Champions", plural: "Division I playoff titles", one: "Division I playoff title" },
];

export const titles = [
  {"year": 1979, "season": "1978-79", "level": "state", "coach": "Ray Pepin", "opponent": "Pilgrim", "score": "66-55", "story": "First state title in school history, finishing a 22-0 league season. The team also won the New England championship."},
  {"year": 1981, "season": "1980-81", "level": "state", "coach": "Ray Pepin", "opponent": "Hope", "score": "57-49"},
  {"year": 1983, "season": "1982-83", "level": "state", "coach": "Ray Pepin", "opponent": "Classical", "score": "54-49"},
  {"year": 1989, "season": "1988-89", "level": "state", "coach": "Steve Ceseretti", "opponent": "Central", "score": "84-45"},
  {"year": 1995, "season": "1994-95", "level": "state", "coach": "Steve Ceseretti", "opponent": "Hope", "score": "69-68 (OT)"},
  {"year": 1997, "season": "1996-97", "level": "state", "coach": "Steve Ceseretti", "opponent": "South Kingstown", "score": "51-41"},
  {"year": 2004, "season": "2003-04", "level": "state", "coach": "Jamal Gomes", "opponent": "Mount Pleasant", "score": "71-48"},
  {"year": 2005, "season": "2004-05", "level": "state", "coach": "Jamal Gomes", "opponent": "Central", "score": "78-44", "date": "2005-03-13", "site": "Ryan Center"},
  {"year": 2006, "season": "2005-06", "level": "state", "coach": "Jamal Gomes", "record": "26-2", "opponent": "Cranston West", "score": "71-69", "date": "2006-03-12", "story": "Joe Mazzulla made the winning shot in the closing seconds."},
  {"year": 2007, "season": "2006-07", "level": "state", "coach": "Jamal Gomes", "record": "23-5", "opponent": "Hope", "score": "75-48", "story": "David Rufful had 19 points and 12 rebounds and was tournament MVP. Brendan O'Brien had 18 and 9, Brendan Degnan 15 and Billy Baron 13."},
  {"year": 2008, "season": "2007-08", "level": "state", "coach": "Jamal Gomes", "record": "24-3", "opponent": "Woonsocket", "score": "67-64 (OT)", "date": "2008-03-09", "story": "Billy Baron scored 26 and was Player of the Game. Kevin McCartney had 19 points and 14 rebounds, Brendan Degnan 16."},
  {"year": 2009, "season": "2008-09", "level": "state", "coach": "Jamal Gomes", "record": "24-3", "opponent": "Mount Pleasant", "score": "94-76", "date": "2009-03-14", "story": "Ricky Ledo 31 points (25 in the first half), Billy Baron 25 and tournament MVP, Matt Barboza 19. Hendricken led 43-33 at the half."},
  {"year": 2010, "season": "2009-10", "level": "state", "coach": "Jamal Gomes", "record": "21-3", "opponent": "North Kingstown", "score": "72-49", "date": "2010-03-13", "story": "Seventh straight state title, matching the longest streak in state history (Central, 1969 to 1975). Ryan Palumbo scored 19 and was Most Outstanding Player. Bryan Vachon and Nick Manning had 15 each."},
  {"year": 2014, "season": "2013-14", "level": "state", "coach": "Jamal Gomes", "record": "19-8", "opponent": "Central", "score": "50-35"},
  {"year": 2016, "season": "2015-16", "level": "state", "coach": "Jamal Gomes", "record": "23-6", "opponent": "La Salle", "score": "62-57", "date": "2016-03-13", "site": "Ryan Center", "story": "Down nine early in the second half, the Hawks went on a 17-0 run. Justin Mazzulla scored 14 and was tournament MVP, Trevor Lawton had 14 and Kyle Henseler 10."},
  {"year": 2017, "season": "2016-17", "level": "state", "coach": "Jamal Gomes", "record": "25-3", "opponent": "Shea", "score": "66-55", "date": "2017-03-19", "site": "Ryan Center", "story": "Bobby Fiorito scored 21, 16 of them after halftime, and was Player of the Game. T.J. Weeks had 20 points, 11 rebounds and 5 blocks. Closed on an 18 game winning streak."},
  {"year": 2018, "season": "2017-18", "level": "state", "coach": "Jamal Gomes", "record": "26-4", "opponent": "Mount Pleasant", "score": "69-61", "date": "2018-03-11", "site": "Ryan Center", "story": "Came back from 11 down at halftime. T.J. Weeks 20, Angel Sanchez 17 and Player of the Game."},
  {"year": 2020, "season": "2019-20", "level": "state", "coach": "Jamal Gomes", "record": "24-2", "note": "Declared state champions when the tournament was stopped after the first round. The school marks this title with an asterisk"},
  {"year": 2021, "season": "2020-21", "level": "state", "coach": "Jamal Gomes", "record": "12-1", "opponent": "Classical", "score": "60-51 (OT)", "date": "2021-03-06", "story": "The state tournament was not held. The Division I champion is listed as state champion. Azmar Abdullah 16, Cam Hughes 11, David Lynch 9. It was 51-51 after regulation."},
  {"year": 2022, "season": "2021-22", "level": "state", "coach": "Jamal Gomes", "record": "18-9", "opponent": "Classical", "score": "71-68 (OT)", "date": "2022-03-13", "story": "David Lynch's three in the final minute forced overtime, a day after Eze Wali's three at the buzzer beat La Salle."},
  {"year": 2023, "season": "2022-23", "level": "state", "coach": "Jamal Gomes", "record": "26-4", "opponent": "La Salle", "score": "67-61", "date": "2023-03-12", "story": "Azmar Abdullah scored 15 in the final and 23 in the semifinal."},
  {"year": 1979, "season": "1978-79", "level": "newengland", "coach": "Ray Pepin", "note": "The only New England title on record. No opponent or score was found"},
  {"year": 2017, "season": "2016-17", "level": "divplayoff", "coach": "Jamal Gomes", "record": "25-3", "opponent": "St. Raphael", "score": "63-54"},
  {"year": 2020, "season": "2019-20", "level": "divplayoff", "coach": "Jamal Gomes", "record": "24-2", "opponent": "North Kingstown", "score": "58-53", "date": "2020-03-08", "story": "Down seven with 3:28 to play. Sebastian Thomas scored 17 of his 32 from there and hit the winning three with 50 seconds left."},
];

// State finals and Division I playoff finals that were lost.
export const deepRuns = [
  {"year": 1967, "what": "State final", "note": "Lost to South Kingstown, 54-53"},
  {"year": 1975, "what": "State final", "note": "Lost to Central, two scores are on record"},
  {"year": 1978, "what": "State final", "note": "Lost to Central, 73-61"},
  {"year": 1980, "what": "State final", "note": "Lost to Mount Pleasant, 58-51"},
  {"year": 1982, "what": "State final", "note": "Lost to La Salle, 69-58"},
  {"year": 1984, "what": "State final", "note": "Lost to Classical, 55-53"},
  {"year": 1988, "what": "State final", "note": "Lost to Central, 88-82"},
  {"year": 1990, "what": "State final", "note": "Lost to Rogers, 69-57"},
  {"year": 1998, "what": "State final", "note": "Lost to La Salle, 53-48"},
  {"year": 2001, "what": "State final", "note": "Lost to St. Raphael, 76-56"},
  {"year": 2016, "what": "Division I playoff final", "note": "Lost to Classical, 82-71"},
  {"year": 2018, "what": "Division I playoff final", "note": "Lost to Mount Pleasant, 78-76 in overtime"},
  {"year": 2019, "what": "Division I playoff final", "note": "Lost to North Kingstown, 64-60"},
  {"year": 2023, "what": "Division I playoff final", "note": "Lost to La Salle, 47-45"},
  {"year": 2025, "what": "State final", "note": "Lost to La Salle, 75-60"},
  {"year": 2025, "what": "Division I playoff final", "note": "Lost to La Salle, 45-41"},
];

// First place in the division at the end of the league season, ties included. Worked out from the
// yearly standings on rihssports.com, not from a published list.
export const firstPlace = [
  {"year": 1968, "season": "1967-68", "what": "Tied for first, Class A-West", "league": "9-3", "coach": "Ray Pepin"},
  {"year": 1979, "season": "1978-79", "what": "First place, Metropolitan Division", "league": "22-0", "coach": "Ray Pepin"},
  {"year": 1981, "season": "1980-81", "what": "First place, Class A-1", "league": "18-1", "coach": "Ray Pepin"},
  {"year": 1983, "season": "1982-83", "what": "First place, Class A-1", "league": "14-4", "coach": "Ray Pepin"},
  {"year": 1984, "season": "1983-84", "what": "First place, Class A-1", "league": "17-1", "coach": "Ray Pepin"},
  {"year": 1988, "season": "1987-88", "what": "First place, Class A-1", "league": "12-4", "coach": "Steve Ceseretti"},
  {"year": 1990, "season": "1989-90", "what": "First place, Class A", "league": "14-2", "coach": "Steve Ceseretti"},
  {"year": 1991, "season": "1990-91", "what": "First place, Class A-1", "league": "18-0", "coach": "Steve Ceseretti"},
  {"year": 1993, "season": "1992-93", "what": "First place, Class A-1", "league": "16-2", "coach": "Steve Ceseretti"},
  {"year": 1995, "season": "1994-95", "what": "First place, Class A-1", "league": "16-2", "coach": "Steve Ceseretti"},
  {"year": 1997, "season": "1996-97", "what": "First place, Division I-South", "league": "17-0", "coach": "Steve Ceseretti"},
  {"year": 1998, "season": "1997-98", "what": "First place, Division I-South", "league": "15-2", "coach": "Steve Ceseretti"},
  {"year": 1999, "season": "1998-99", "what": "First place, Division I-South", "league": "16-1", "coach": "Steve Ceseretti"},
  {"year": 2004, "season": "2003-04", "what": "Tied for first, Division I-AA", "league": "14-2", "coach": "Jamal Gomes"},
  {"year": 2005, "season": "2004-05", "what": "First place, Division I-South", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2006, "season": "2005-06", "what": "First place, Division I-South", "league": "18-0", "coach": "Jamal Gomes"},
  {"year": 2007, "season": "2006-07", "what": "First place, Division I-West", "league": "15-3", "coach": "Jamal Gomes"},
  {"year": 2008, "season": "2007-08", "what": "First place, Division I-West", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2009, "season": "2008-09", "what": "First place, Division I-West", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2010, "season": "2009-10", "what": "First place, Division I-West", "league": "16-2", "coach": "Jamal Gomes"},
  {"year": 2011, "season": "2010-11", "what": "Tied for first, Division I-South", "league": "13-5", "coach": "Jamal Gomes"},
  {"year": 2017, "season": "2016-17", "what": "First place, Division I-South", "league": "16-2", "coach": "Jamal Gomes"},
  {"year": 2018, "season": "2017-18", "what": "First place, Division I-South", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2019, "season": "2018-19", "what": "First place, Division I-A", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2020, "season": "2019-20", "what": "First place, Division I-A", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2021, "season": "2020-21", "what": "Tied for first, Division I-South/Central", "league": "8-1", "coach": "Jamal Gomes"},
  {"year": 2023, "season": "2022-23", "what": "First place, Division I-A", "league": "17-1", "coach": "Jamal Gomes"},
  {"year": 2024, "season": "2023-24", "what": "First place, Division I-A", "league": "15-3", "coach": "Jamal Gomes"},
];

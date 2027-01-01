// EVERY SEASON with a result on record, oldest first, up to last season.
// Written by _work/convert1.py from research/data.json and the MaxPreps game lists in _work.
// 2009-10 on: the MHSAA team pages. 2005-06 to 2008-09: MaxPreps. Earlier rows: title and finals years only.
// Sixteen more rows have no record: seasons known only from the League Champs wall of the gym (a league title),
// the years that can be read in full in the school's team photo. 1953, 1954 and 1972 sit behind a backboard there and are left out.
// No source was found for the other seasons between 1919 and 2005, so they are not listed.
export const seasons = [
  {"season": "1918-19", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "State runner-up, before the MHSAA tournament", "note": "Marked non-MHSAA on the school's list"},
  {"season": "1929-30", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class B final: lost to Negaunee 31-25"},
  {"season": "1932-33", "w": null, "l": null, "coach": "Rev. Andrew Wotta", "league": "", "finish": "Class C state champions", "postseason": "Won the final 32-8 over Boyne City"},
  {"season": "1958-59", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1961-62", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1964-65", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1965-66", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1966-67", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1967-68", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1968-69", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1969-70", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1971-72", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class C semifinal: lost to Shelby", "note": "Score not found"},
  {"season": "1977-78", "w": null, "l": null, "coach": "Bob Shoemaker", "league": "", "finish": "Class D state champions", "postseason": "Won the final 67-52 over Detroit St. Martin dePorres"},
  {"season": "1981-82", "w": null, "l": null, "coach": "Bob Shoemaker", "league": "", "finish": "Class C state champions", "postseason": "Won the final 76-48 over Reed City"},
  {"season": "1988-89", "w": null, "l": null, "coach": "George Porritt", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1993-94", "w": null, "l": null, "coach": "", "league": "", "finish": "", "postseason": "Class C final: lost to Grandville Calvin Christian 85-83 in overtime", "note": "Coach not found"},
  {"season": "1994-95", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1995-96", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1996-97", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1998-99", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "1999-00", "w": 28, "l": 0, "coach": "George Porritt", "league": "", "finish": "Class B state champions. League and regional champions", "postseason": "Won the final 62-59 over Flint Beecher", "note": "28-0 as printed on the MHSAA box score of the final"},
  {"season": "2000-01", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "2001-02", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "2003-04", "w": null, "l": null, "coach": "", "league": "", "finish": "League champions", "postseason": "", "note": "Known only from the League Champs wall in the gym"},
  {"season": "2005-06", "w": 18, "l": 4, "coach": "George Porritt", "league": "5-0", "finish": "League, district and regional champions", "postseason": "Class A semifinal: lost to Okemos 57-56", "note": "Record per MaxPreps"},
  {"season": "2006-07", "w": 22, "l": 3, "coach": "George Porritt", "league": "11-1", "finish": "League and district champions", "postseason": "Regional final: lost to Flint Northern 58-56", "note": "Record per MaxPreps"},
  {"season": "2007-08", "w": 19, "l": 6, "coach": "George Porritt", "league": "8-4", "finish": "League, district and regional champions", "postseason": "Class A quarterfinal: lost to Romulus 54-48", "note": "Record per MaxPreps"},
  {"season": "2008-09", "w": 14, "l": 9, "coach": "George Porritt", "league": "7-4", "finish": "District champions", "postseason": "Regional: lost to Hartland 57-55", "note": "Record per MaxPreps"},
  {"season": "2009-10", "w": 4, "l": 15, "coach": "George Porritt", "league": "2-8", "finish": "", "postseason": "District: lost to North Farmington 71-59", "note": "4-16 per MaxPreps"},
  {"season": "2010-11", "w": 15, "l": 10, "coach": "George Porritt", "league": "4-4", "finish": "District and regional champions", "postseason": "Quarterfinal: lost to Bay City Western 60-49", "note": "13-9 per MaxPreps"},
  {"season": "2011-12", "w": 14, "l": 11, "coach": "George Porritt", "league": "3-7", "finish": "District and regional champions", "postseason": "Class A quarterfinal: lost to Saginaw 62-42"},
  {"season": "2012-13", "w": 11, "l": 11, "coach": "George Porritt", "league": "4-5", "finish": "", "postseason": "District final: lost to Bloomfield Hills Lahser 55-52", "note": "12-11 per MaxPreps"},
  {"season": "2013-14", "w": 13, "l": 11, "coach": "George Porritt", "league": "3-8", "finish": "District champions", "postseason": "Regional: lost at Howell 57-47"},
  {"season": "2014-15", "w": 10, "l": 11, "coach": "George Porritt", "league": "4-6", "finish": "", "postseason": "District: lost to Walled Lake Western 49-36", "note": "10-12 per MaxPreps"},
  {"season": "2015-16", "w": 9, "l": 12, "coach": "Todd Covert", "league": "4-4", "finish": "", "postseason": "District: lost to North Farmington 55-48"},
  {"season": "2016-17", "w": 16, "l": 7, "coach": "Todd Covert", "league": "4-5", "finish": "", "postseason": "District final: lost to West Bloomfield 57-43", "note": "13-7 per MaxPreps"},
  {"season": "2017-18", "w": 15, "l": 8, "coach": "Todd Covert", "league": "5-5", "finish": "District champions", "postseason": "Regional final: lost to Clarkston 58-35", "note": "15-9 per MaxPreps"},
  {"season": "2018-19", "w": 15, "l": 8, "coach": "Todd Covert", "league": "4-5", "finish": "District champions", "postseason": "Regional: lost at Howell 59-46", "note": "15-10 per MaxPreps. The coach's table in the MHSAA's 2025 finals program also codes a regional title for this season. The results on record show a regional loss at Howell, so it is not counted here"},
  {"season": "2019-20", "w": 21, "l": 1, "coach": "Todd Covert", "league": "8-0", "finish": "Catholic League champions", "postseason": "Two district wins. No games after March 11, 2020"},
  {"season": "2020-21", "w": 14, "l": 1, "coach": "Todd Covert", "league": "", "finish": "Catholic League, district and regional champions", "postseason": "Quarterfinal: lost at Grand Blanc 58-53", "note": "14-1 per the MHSAA, 14-3 per MaxPreps"},
  {"season": "2021-22", "w": 20, "l": 5, "coach": "Todd Covert", "league": "4-4", "finish": "Catholic League, district and regional champions", "postseason": "Quarterfinal: lost to Warren De La Salle 50-48"},
  {"season": "2022-23", "w": 16, "l": 11, "coach": "Todd Covert", "league": "2-6", "finish": "District and regional champions", "postseason": "Division 1 semifinal: lost to Muskegon 65-42", "note": "14-11 in the 25 games MaxPreps lists"},
  {"season": "2023-24", "w": 27, "l": 1, "coach": "Todd Covert", "league": "9-1", "finish": "Division 1 state champions. Catholic League, district and regional champions", "postseason": "Won the final 63-52 over North Farmington"},
  {"season": "2024-25", "w": 20, "l": 7, "coach": "Todd Covert", "league": "5-2", "finish": "Catholic League, district and regional champions", "postseason": "Division 1 semifinal: lost to East Lansing 51-44"},
  {"season": "2025-26", "w": 10, "l": 11, "coach": "Todd Covert", "league": "1-6", "finish": "", "postseason": "District: lost at West Bloomfield 39-36"},
];

// No source prints an all time record.
export const programBase = null;

// Game by game pages for older seasons (MaxPreps game lists, and the 2000 MHSAA tournament).
export const seasonDetail = {
 "2024-25": {
  "summary": [
   "The defending champions won the Catholic League title again, 58-57 over U-D Jesuit on February 14, then the district and the regional, and beat L'Anse Creuse North 73-42 in the quarterfinal. East Lansing ended the run 51-44 in the Division 1 semifinal after St. Mary's had scored the first 10 points.",
   "Trey McKenney became the school's career scoring leader in the December 28 win over Toledo Whitmer and was named Mr. Basketball in the week of the semifinals. He missed the games from January 9 to February 8, and the team went 4-2 without him.",
   "The MHSAA prints the final record as 20-7. The game lists that could be read hold 26 of those games. Two games carry two different scores in print, so only the result is shown for them."
  ],
  "honors": [
   {
    "who": "Trey McKenney",
    "what": "Mr. Basketball of Michigan"
   },
   {
    "who": "Trey McKenney",
    "what": "McDonald's All-American"
   },
   {
    "who": "Trey McKenney",
    "what": "Associated Press Division 1 Player of the Year"
   },
   {
    "who": "Trey McKenney",
    "what": "Gatorade Michigan Player of the Year"
   },
   {
    "who": "Sharod Barnes, Trey McKenney, Isaiah Hines",
    "what": "Captains"
   }
  ],
  "leaders": [
   {
    "label": "Points a game through the regional, per the MHSAA finals program",
    "who": "Trey McKenney",
    "value": "22.9"
   },
   {
    "label": "Rebounds a game through the regional, per the MHSAA finals program",
    "who": "Trey McKenney",
    "value": "10.1"
   },
   {
    "label": "Assists a game through the regional, per the MHSAA finals program",
    "who": "Sharod Barnes",
    "value": "4.2"
   },
   {
    "label": "Blocks a game through the regional, per the MHSAA finals program",
    "who": "Jayden Savoury",
    "value": "1.6"
   }
  ],
  "games": [
   {
    "date": "2024-11-30",
    "opp": "The Villages Charter (Fla.)",
    "us": 60,
    "them": 65
   },
   {
    "date": "2024-12-03",
    "opp": "Auburn Hills Avondale",
    "us": 65,
    "them": 39
   },
   {
    "date": "2024-12-06",
    "opp": "Toledo St. John's Jesuit",
    "us": 54,
    "them": 53,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-12-13",
    "opp": "U-D Jesuit",
    "us": 54,
    "them": 63,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-12-20",
    "opp": "Warren De La Salle",
    "us": 82,
    "them": 50,
    "tag": "CHSL"
   },
   {
    "date": "2024-12-21",
    "opp": "Rockford",
    "us": 51,
    "them": 44
   },
   {
    "date": "2024-12-28",
    "opp": "Toledo Whitmer",
    "us": 67,
    "them": 52,
    "top": "Trey McKenney passes 1,688 points for the school record"
   },
   {
    "date": "2024-12-29",
    "opp": "Wayne Memorial",
    "us": 62,
    "them": 48
   },
   {
    "date": "2025-01-01",
    "opp": "Indianapolis Cathedral",
    "us": 65,
    "them": 68
   },
   {
    "date": "2025-01-07",
    "opp": "Toledo Central Catholic",
    "us": 70,
    "them": 62,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2025-01-09",
    "opp": "IMG Academy (Fla.)",
    "us": 62,
    "them": 67
   },
   {
    "date": "2025-01-11",
    "opp": "East Lansing",
    "won": false
   },
   {
    "date": "2025-01-17",
    "opp": "Detroit Catholic Central",
    "us": 57,
    "them": 47,
    "tag": "CHSL"
   },
   {
    "date": "2025-01-24",
    "opp": "Brother Rice",
    "us": 64,
    "them": 66,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2025-01-31",
    "opp": "Toledo St. Francis de Sales",
    "us": 60,
    "them": 42,
    "tag": "CHSL"
   },
   {
    "date": "2025-02-01",
    "opp": "Grand Rapids Northview",
    "us": 49,
    "them": 48
   },
   {
    "date": "2025-02-08",
    "opp": "Toledo St. John's Jesuit",
    "us": 64,
    "them": 52
   },
   {
    "date": "2025-02-11",
    "opp": "Brother Rice",
    "us": 72,
    "them": 41
   },
   {
    "date": "2025-02-14",
    "opp": "U-D Jesuit",
    "us": 58,
    "them": 57,
    "tag": "Catholic League final",
    "post": true
   },
   {
    "date": "2025-02-22",
    "opp": "Detroit Renaissance",
    "us": 76,
    "them": 73,
    "ot": 1
   },
   {
    "date": "2025-02-26",
    "opp": "White Lake Lakeland",
    "us": 75,
    "them": 22,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2025-02-28",
    "opp": "West Bloomfield",
    "us": 69,
    "them": 44,
    "site": "A",
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2025-03-04",
    "opp": "Grand Blanc",
    "tag": "MHSAA regional",
    "post": true,
    "won": true
   },
   {
    "date": "2025-03-06",
    "opp": "Waterford Mott",
    "us": 54,
    "them": 37,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2025-03-11",
    "opp": "L'Anse Creuse North",
    "us": 73,
    "them": 42,
    "tag": "MHSAA quarterfinal",
    "post": true
   },
   {
    "date": "2025-03-14",
    "opp": "East Lansing",
    "us": 44,
    "them": 51,
    "tag": "MHSAA semifinal",
    "post": true,
    "site": "N",
    "top": "Trey McKenney 21"
   }
  ]
 },
 "2023-24": {
  "summary": [
   "St. Mary's lost once, 60-55 at U-D Jesuit on December 18, and then won 24 in a row: the Catholic League title (58-55 over Brother Rice, the third win over Brother Rice that winter), Operation Friendship over Detroit Cass Tech, the district, the regional, and three games at the Breslin Center.",
   "In the Division 1 final Trey McKenney scored 32 with 10 rebounds and made all 14 of his free throws in a 63-52 win over North Farmington. It was the program's fifth state title, its first since 2000 and its first in the state's largest class."
  ],
  "honors": [
   {
    "who": "Trey McKenney",
    "what": "Associated Press Division 1 Player of the Year"
   },
   {
    "who": "Trey McKenney",
    "what": "Gatorade Michigan Player of the Year"
   }
  ],
  "games": [
   {
    "date": "2023-12-02",
    "opp": "Carman-Ainsworth",
    "us": 67,
    "them": 25
   },
   {
    "date": "2023-12-12",
    "opp": "Old Redford Academy",
    "us": 70,
    "them": 40
   },
   {
    "date": "2023-12-15",
    "opp": "Toledo St. John's Jesuit",
    "us": 61,
    "them": 49
   },
   {
    "date": "2023-12-18",
    "opp": "U-D Jesuit",
    "us": 55,
    "them": 60,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2023-12-21",
    "opp": "Flint Beecher",
    "us": 89,
    "them": 47
   },
   {
    "date": "2023-12-29",
    "opp": "University Prep",
    "us": 80,
    "them": 53
   },
   {
    "date": "2023-12-30",
    "opp": "Lincoln",
    "us": 65,
    "them": 58
   },
   {
    "date": "2024-01-05",
    "opp": "Warren De La Salle",
    "us": 54,
    "them": 40,
    "tag": "CHSL"
   },
   {
    "date": "2024-01-09",
    "opp": "Detroit Catholic Central",
    "us": 70,
    "them": 56,
    "tag": "CHSL"
   },
   {
    "date": "2024-01-14",
    "opp": "Brother Rice",
    "us": 66,
    "them": 47,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-01-19",
    "opp": "U-D Jesuit",
    "us": 76,
    "them": 68,
    "tag": "CHSL"
   },
   {
    "date": "2024-01-23",
    "opp": "Warren De La Salle",
    "us": 68,
    "them": 55,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-01-26",
    "opp": "Toledo Central Catholic",
    "us": 72,
    "them": 55,
    "tag": "CHSL"
   },
   {
    "date": "2024-01-30",
    "opp": "Detroit Catholic Central",
    "us": 91,
    "them": 48,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-02-02",
    "opp": "Brother Rice",
    "us": 59,
    "them": 41,
    "tag": "CHSL"
   },
   {
    "date": "2024-02-03",
    "opp": "East Lansing",
    "us": 56,
    "them": 37
   },
   {
    "date": "2024-02-06",
    "opp": "Toledo St. Francis de Sales",
    "us": 68,
    "them": 59,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2024-02-10",
    "opp": "Toledo Central Catholic",
    "us": 62,
    "them": 38
   },
   {
    "date": "2024-02-13",
    "opp": "Warren De La Salle",
    "us": 65,
    "them": 46
   },
   {
    "date": "2024-02-17",
    "opp": "Brother Rice",
    "us": 58,
    "them": 55,
    "tag": "Catholic League final",
    "post": true
   },
   {
    "date": "2024-02-24",
    "opp": "Detroit Cass Tech",
    "us": 73,
    "them": 41,
    "tag": "Operation Friendship"
   },
   {
    "date": "2024-02-28",
    "opp": "White Lake Lakeland",
    "us": 67,
    "them": 22,
    "site": "A",
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2024-03-01",
    "opp": "West Bloomfield",
    "us": 60,
    "them": 36,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2024-03-05",
    "opp": "Milford",
    "us": 61,
    "them": 39,
    "site": "A",
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2024-03-07",
    "opp": "Grand Blanc",
    "us": 65,
    "them": 40,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2024-03-12",
    "opp": "Brother Rice",
    "us": 52,
    "them": 43,
    "tag": "MHSAA quarterfinal",
    "post": true
   },
   {
    "date": "2024-03-15",
    "opp": "Ann Arbor Huron",
    "us": 82,
    "them": 42,
    "tag": "MHSAA semifinal",
    "post": true,
    "site": "N",
    "top": "Trey McKenney 20"
   },
   {
    "date": "2024-03-16",
    "opp": "North Farmington",
    "us": 63,
    "them": 52,
    "tag": "MHSAA Division 1 final",
    "post": true,
    "site": "N",
    "top": "Trey McKenney 32"
   }
  ]
 },
 "2022-23": {
  "summary": [
   "A team that finished 16-11 won the district and the regional, beat Warren De La Salle 55-44 in the quarterfinal and reached the program's first semifinal since 2006. Muskegon won that game 65-42. Sophomore Trey McKenney had 20 points and 10 rebounds, sophomore Sharod Barnes 13 points.",
   "The MHSAA prints the record as 16-11. MaxPreps lists the 25 games below."
  ],
  "honors": [
   {
    "who": "Trey McKenney",
    "what": "Associated Press Division 1 Player of the Year"
   }
  ],
  "games": [
   {
    "date": "2022-12-05",
    "opp": "Detroit Renaissance",
    "us": 57,
    "them": 50,
    "site": "A"
   },
   {
    "date": "2022-12-13",
    "opp": "Michigan Collegiate",
    "us": 44,
    "them": 45
   },
   {
    "date": "2022-12-17",
    "opp": "Kenwood",
    "us": 54,
    "them": 61
   },
   {
    "date": "2022-12-27",
    "opp": "Ferndale",
    "us": 54,
    "them": 39,
    "site": "A"
   },
   {
    "date": "2022-12-28",
    "opp": "Edison Academy",
    "us": 62,
    "them": 42
   },
   {
    "date": "2023-01-06",
    "opp": "U-D Jesuit",
    "us": 67,
    "them": 64,
    "ot": 1,
    "tag": "CHSL"
   },
   {
    "date": "2023-01-10",
    "opp": "Warren De La Salle",
    "us": 63,
    "them": 45,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2023-01-14",
    "opp": "Grand Blanc",
    "us": 49,
    "them": 60
   },
   {
    "date": "2023-01-17",
    "opp": "Brother Rice",
    "us": 48,
    "them": 66,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2023-01-21",
    "opp": "East Kentwood",
    "us": 56,
    "them": 41,
    "site": "A"
   },
   {
    "date": "2023-01-24",
    "opp": "Detroit Catholic Central",
    "us": 42,
    "them": 56,
    "tag": "CHSL"
   },
   {
    "date": "2023-01-27",
    "opp": "U-D Jesuit",
    "us": 49,
    "them": 64,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2023-01-31",
    "opp": "Warren De La Salle",
    "us": 54,
    "them": 66,
    "tag": "CHSL"
   },
   {
    "date": "2023-02-04",
    "opp": "Detroit Catholic Central",
    "us": 67,
    "them": 51
   },
   {
    "date": "2023-02-07",
    "opp": "Brother Rice",
    "us": 69,
    "them": 74,
    "tag": "CHSL"
   },
   {
    "date": "2023-02-10",
    "opp": "Detroit Catholic Central",
    "us": 56,
    "them": 68,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2023-02-14",
    "opp": "Lincoln",
    "us": 68,
    "them": 64,
    "ot": 1
   },
   {
    "date": "2023-02-25",
    "opp": "River Rouge",
    "us": 49,
    "them": 53
   },
   {
    "date": "2023-03-01",
    "opp": "Detroit Public Safety Academy",
    "us": 94,
    "them": 51,
    "site": "A"
   },
   {
    "date": "2023-03-08",
    "opp": "West Bloomfield",
    "us": 57,
    "them": 47,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2023-03-10",
    "opp": "Brother Rice",
    "us": 57,
    "them": 50,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2023-03-13",
    "opp": "U-D Jesuit",
    "us": 72,
    "them": 69,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2023-03-15",
    "opp": "North Farmington",
    "us": 56,
    "them": 44,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2023-03-21",
    "opp": "Warren De La Salle",
    "us": 55,
    "them": 44,
    "tag": "MHSAA quarterfinal",
    "post": true
   },
   {
    "date": "2023-03-24",
    "opp": "Muskegon",
    "us": 42,
    "them": 65,
    "tag": "MHSAA semifinal",
    "post": true,
    "site": "N",
    "top": "Trey McKenney 20"
   }
  ]
 },
 "2021-22": {
  "summary": [
   "Catholic League champions with wins over U-D Jesuit (65-43) and Detroit Catholic Central in the tournament, then district and regional champions. The season ended 50-48 against Warren De La Salle in the quarterfinal."
  ],
  "games": [
   {
    "date": "2021-12-07",
    "opp": "Sterling Heights Stevenson",
    "us": 67,
    "them": 24
   },
   {
    "date": "2021-12-12",
    "opp": "Grosse Pointe South",
    "us": 72,
    "them": 48,
    "site": "A"
   },
   {
    "date": "2021-12-16",
    "opp": "Clarkston",
    "us": 60,
    "them": 51,
    "site": "A"
   },
   {
    "date": "2021-12-27",
    "opp": "Canton",
    "us": 76,
    "them": 46
   },
   {
    "date": "2021-12-30",
    "opp": "Ferndale",
    "us": 70,
    "them": 51
   },
   {
    "date": "2022-01-08",
    "opp": "Grand Blanc",
    "us": 65,
    "them": 62,
    "site": "A"
   },
   {
    "date": "2022-01-11",
    "opp": "Warren De La Salle",
    "us": 66,
    "them": 64,
    "site": "A",
    "ot": 2,
    "tag": "CHSL"
   },
   {
    "date": "2022-01-14",
    "opp": "Brother Rice",
    "us": 43,
    "them": 45,
    "tag": "CHSL"
   },
   {
    "date": "2022-01-18",
    "opp": "Detroit Catholic Central",
    "us": 75,
    "them": 64,
    "tag": "CHSL"
   },
   {
    "date": "2022-01-21",
    "opp": "U-D Jesuit",
    "us": 61,
    "them": 65,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2022-01-28",
    "opp": "Warren De La Salle",
    "us": 47,
    "them": 34,
    "tag": "CHSL"
   },
   {
    "date": "2022-02-01",
    "opp": "Brother Rice",
    "us": 50,
    "them": 62,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2022-02-04",
    "opp": "Detroit Catholic Central",
    "us": 81,
    "them": 64,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2022-02-05",
    "opp": "Christian",
    "us": 63,
    "them": 48
   },
   {
    "date": "2022-02-08",
    "opp": "U-D Jesuit",
    "us": 56,
    "them": 57,
    "tag": "CHSL"
   },
   {
    "date": "2022-02-18",
    "opp": "University Prep",
    "us": 69,
    "them": 49
   },
   {
    "date": "2022-02-19",
    "opp": "Dearborn Divine Child",
    "us": 71,
    "them": 53
   },
   {
    "date": "2022-02-23",
    "opp": "U-D Jesuit",
    "us": 65,
    "them": 43,
    "tag": "Catholic League semifinal",
    "post": true
   },
   {
    "date": "2022-02-26",
    "opp": "Detroit Catholic Central",
    "us": 68,
    "them": 48,
    "site": "A",
    "tag": "Catholic League final",
    "post": true
   },
   {
    "date": "2022-03-04",
    "opp": "Detroit King",
    "us": 50,
    "them": 49
   },
   {
    "date": "2022-03-09",
    "opp": "Bloomfield Hills",
    "us": 78,
    "them": 53,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2022-03-11",
    "opp": "Brother Rice",
    "us": 63,
    "them": 40,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2022-03-14",
    "opp": "North Farmington",
    "us": 46,
    "them": 44,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2022-03-16",
    "opp": "Hamtramck",
    "us": 83,
    "them": 72,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "date": "2022-03-22",
    "opp": "Warren De La Salle",
    "us": 48,
    "them": 50,
    "tag": "MHSAA quarterfinal",
    "post": true
   }
  ]
 },
 "2019-20": {
  "summary": [
   "The Eaglets lost once, won the Catholic League title 61-54 over U-D Jesuit on February 29, and had won two district games when the season stopped. No games are listed after March 11, 2020."
  ],
  "games": [
   {
    "date": "2019-12-10",
    "opp": "Denby",
    "us": 62,
    "them": 16
   },
   {
    "date": "2019-12-15",
    "opp": "Roseville",
    "us": 57,
    "them": 32
   },
   {
    "date": "2019-12-20",
    "opp": "Clarkston",
    "us": 68,
    "them": 55
   },
   {
    "date": "2019-12-27",
    "opp": "Farmington",
    "us": 73,
    "them": 54
   },
   {
    "date": "2020-01-04",
    "opp": "Grand Blanc",
    "us": 69,
    "them": 66,
    "site": "A"
   },
   {
    "date": "2020-01-08",
    "opp": "Pioneer",
    "us": 61,
    "them": 44
   },
   {
    "date": "2020-01-14",
    "opp": "Detroit Catholic Central",
    "us": 94,
    "them": 55,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2020-01-17",
    "opp": "U-D Jesuit",
    "us": 60,
    "them": 50,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2020-01-20",
    "opp": "Flint Beecher",
    "us": 61,
    "them": 70
   },
   {
    "date": "2020-01-21",
    "opp": "Warren De La Salle",
    "us": 65,
    "them": 56,
    "tag": "CHSL"
   },
   {
    "date": "2020-01-28",
    "opp": "Brother Rice",
    "us": 60,
    "them": 51,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2020-02-01",
    "opp": "Hudsonville",
    "us": 65,
    "them": 47
   },
   {
    "date": "2020-02-04",
    "opp": "Detroit Catholic Central",
    "us": 63,
    "them": 43,
    "tag": "CHSL"
   },
   {
    "date": "2020-02-07",
    "opp": "U-D Jesuit",
    "us": 68,
    "them": 60,
    "tag": "CHSL"
   },
   {
    "date": "2020-02-11",
    "opp": "Warren De La Salle",
    "us": 75,
    "them": 52,
    "site": "A",
    "tag": "CHSL"
   },
   {
    "date": "2020-02-14",
    "opp": "Brother Rice",
    "us": 61,
    "them": 42,
    "tag": "CHSL"
   },
   {
    "date": "2020-02-22",
    "opp": "Dearborn Divine Child",
    "us": 85,
    "them": 55
   },
   {
    "date": "2020-02-26",
    "opp": "Brother Rice",
    "us": 74,
    "them": 40
   },
   {
    "date": "2020-02-29",
    "opp": "U-D Jesuit",
    "us": 61,
    "them": 54,
    "tag": "Catholic League final",
    "post": true
   },
   {
    "date": "2020-03-05",
    "opp": "Detroit Cass Tech",
    "us": 70,
    "them": 65,
    "ot": 1
   },
   {
    "date": "2020-03-09",
    "opp": "Pontiac",
    "us": 78,
    "them": 46,
    "tag": "MHSAA district",
    "post": true
   },
   {
    "date": "2020-03-11",
    "opp": "Bloomfield Hills",
    "us": 78,
    "them": 55,
    "tag": "MHSAA district",
    "post": true
   }
  ]
 },
 "1999-00": {
  "summary": [
   "George Porritt's team won the Class B title 62-59 over Flint Beecher at Michigan State on March 25, 2000, in front of 7,601. Maurice Searight made 12 of 15 shots for 25 points with nine rebounds and six assists, and Jonte Jones scored 17.",
   "The box score of the final prints the record as 28-0, and the 28 wins are tied for the most in a season in the MHSAA record book. Only the tournament games from the regional on could be found."
  ],
  "games": [
   {
    "opp": "Mt. Clemens",
    "us": 86,
    "them": 37,
    "tag": "MHSAA regional",
    "post": true
   },
   {
    "opp": "Detroit Renaissance",
    "us": 79,
    "them": 64,
    "tag": "MHSAA regional final",
    "post": true
   },
   {
    "opp": "Chelsea",
    "us": 74,
    "them": 49,
    "tag": "MHSAA quarterfinal",
    "post": true
   },
   {
    "date": "2000-03-23",
    "opp": "Niles",
    "site": "N",
    "us": 66,
    "them": 47,
    "tag": "MHSAA semifinal",
    "post": true,
    "top": "Jermaine Gonzales 22"
   },
   {
    "date": "2000-03-25",
    "opp": "Flint Beecher",
    "site": "N",
    "us": 62,
    "them": 59,
    "tag": "MHSAA Class B final",
    "post": true,
    "top": "Maurice Searight 25"
   }
  ]
 }
};

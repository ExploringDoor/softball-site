// CHAMPIONSHIPS. State and regional titles are counted. District titles are listed by year and never counted (minor: true): the list is known to be
// incomplete, because none of Jack Clark's six district titles could be dated. 1984, 1989 and 1996 are left out: the UIL archive lists the team first
// among its district's playoff teams without the word champion.
// Written by _work/convert.py from research/data.json. Edit the script, not this file.

export const levels = [
  {"key": "state", "label": "State Champions", "short": "State", "plural": "state championships", "one": "state championship"},
  {"key": "regional", "label": "Regional Champions", "short": "Regional", "plural": "regional championships", "one": "regional championship"},
  {"key": "district", "label": "District Champions", "short": "District", "plural": "district titles", "one": "district title", "minor": true},
  {"key": "tournament", "label": "Tournament Champions", "short": "Tourney", "plural": "tournament titles", "one": "tournament title", "minor": true},
];

export const titles = [
  {"year": 1968, "season": "1967-68", "level": "state", "opponent": "Lubbock Dunbar", "score": "51-49", "site": "Austin", "coach": "Bob Stamps", "record": "26-8"},
  {"year": 1968, "season": "1967-68", "level": "regional", "coach": "Bob Stamps", "record": "26-8", "note": "Beat Mineral Wells and Henderson in the regional tournament. Scores not found"},
  {"year": 1993, "season": "1992-93", "level": "district", "coach": "Jimmy Roe", "note": "District 11-5A"},
  {"year": 2009, "season": "2008-09", "level": "district", "coach": "Rob Wylie", "record": "21-13", "note": "9-2 in district"},
  {"year": 2021, "season": "2021-22", "level": "tournament", "opponent": "Odessa", "score": "86-67", "date": "2021-12-04", "coach": "Joe Duffield", "record": "33-5", "site": "Chisholm Trail Tournament"},
  {"year": 2023, "season": "2022-23", "level": "state", "opponent": "Beaumont United", "score": "55-44", "site": "the Alamodome in San Antonio", "date": "2023-03-11", "coach": "Joe Duffield", "record": "34-3", "photos": [{"src": "/photos/2023-state-team.jpg", "w": 1600, "h": 900, "alt": "The 2023 Lake Highlands team with the state trophy and a net under the Alamodome scoreboard, which reads Beaumont United 44, Lake Highlands 55", "caption": "State champions: the Wildcats with the trophy at the Alamodome, March 11, 2023. Photo: Lake Highlands High School", "pos": "50% 30%"}, {"src": "/photos/2023-state-champs-graphic.jpg", "w": 1200, "h": 600, "alt": "School graphic that reads Congratulations Lake Highlands State Champs, UIL Boys 6A Basketball Championship", "caption": "The school's own graphic for the 2023 Class 6A title, from the Lake Highlands High School athletics page"}]},
  {"year": 2023, "season": "2022-23", "level": "regional", "opponent": "Byron Nelson", "score": "62-36", "site": "Wilkerson-Greines Activity Center, Fort Worth", "date": "2023-03-04", "coach": "Joe Duffield", "record": "34-3"},
  {"year": 2023, "season": "2022-23", "level": "district", "coach": "Joe Duffield", "record": "34-3", "note": "District 7-6A, 16-0"},
  {"year": 2025, "season": "2024-25", "level": "district", "coach": "Joe Duffield", "record": "26-9", "note": "District 7-6A, shared with Dallas Jesuit at 12-2"},
  {"year": 2026, "season": "2025-26", "level": "district", "coach": "Joe Duffield", "record": "21-10", "note": "District 7-6A, 13-1"},
];

export const deepRuns = [
  {"year": 1993, "what": "Regional semifinal", "note": "Beat Irving Nimitz 74-67 and Arlington Martin 56-55, then lost to Temple 84-62"},
  {"year": 1995, "what": "Regional quarterfinal", "note": "Beat North Garland 67-58 and Duncanville 61-51, then lost to Plano 50-34"},
  {"year": 2004, "what": "Regional quarterfinal", "note": "The third round, per the Lake Highlands Advocate. Scores were not found"},
  {"year": 2021, "what": "Regional quarterfinal", "note": "Beat Arlington Lamar 61-51 and Coppell 53-50, then lost to Dallas Jesuit 55-46"},
  {"year": 2022, "what": "Regional quarterfinal", "note": "Beat Arlington Bowie 69-47 and Plano 58-56, then lost to Arlington Martin 66-62"},
];

export const titlesNote = "District titles are listed, not counted: Jack Clark's teams won six in nine seasons between 1981 and 1990, per the Lake Highlands Advocate, and none of the six could be dated. The UIL archive lists Lake Highlands first among its district's playoff teams in 1984, 1989 and 1996, without the word champion, so those years are not listed.";

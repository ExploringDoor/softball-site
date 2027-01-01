// CHAMPIONSHIPS. Counts as the school prints them on its School of Champions page and as Cal-Hi Sports counts them:
// 5 state, 6 regional, 4 CIF Southern Section, 11 league. In season tournaments are told on the History page and never counted.
// Written by _work/gen.py from research/data.json (titles[]).
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "regional", label: "Regional Champions", short: "Regional", plural: "regional titles", one: "regional title" },
  { key: "section", label: "CIF-SS Champions", short: "CIF-SS", word: "Champions", plural: "CIF Southern Section titles", one: "CIF Southern Section title" },
  { key: "league", label: "League Champions", short: "League", plural: "league titles", one: "league title" },
];

export const titles = [
  {year: 2010, season: "2009-10", level: "league", record: "23-9", note: "Delphic League, 7-1."},
  {year: 2011, season: "2010-11", level: "section", opponent: "Montclair Prep", score: "48-45", site: "Mater Dei HS", date: "2011-03-04", coach: "Ryan Silver", record: "27-6", note: "Division 5A. The first CIF Southern Section title."},
  {year: 2014, season: "2013-14", level: "league", coach: "Ty Nichols", record: "29-4", note: "10-0 in the league."},
  {year: 2015, season: "2014-15", level: "league", coach: "Ty Nichols", record: "26-5", note: "Gold Coast League, 10-0."},
  {year: 2015, season: "2014-15", level: "regional", opponent: "Price", score: "70-44", date: "2015-03-21", coach: "Ty Nichols", record: "26-5", note: "Division V."},
  {year: 2015, season: "2014-15", level: "state", opponent: "University (San Francisco)", score: "80-55", site: "Sleep Train Arena, Sacramento", date: "2015-03-27", coach: "Ty Nichols", record: "26-5", note: "Division V. The first state title."},
  {year: 2016, season: "2015-16", level: "league", coach: "Ty Nichols", record: "26-5", note: "Gold Coast League, 10-0."},
  {year: 2017, season: "2016-17", level: "league", coach: "Ty Nichols", record: "27-4", note: "Gold Coast League, 7-0."},
  {year: 2018, season: "2017-18", level: "league", coach: "Andre Chevalier", record: "27-4", note: "Gold Coast League, 7-0."},
  {year: 2018, season: "2017-18", level: "regional", opponent: "Etiwanda", score: "58-55", date: "2018-03-17", coach: "Andre Chevalier", record: "27-4", note: "Open Division."},
  {year: 2018, season: "2017-18", level: "state", opponent: "Sheldon", score: "75-62", site: "Golden 1 Center", date: "2018-03-24", coach: "Andre Chevalier", record: "27-4", note: "Open Division. Andre Chevalier's first season as head coach.",
    photos: [
      {src: "/photos/2018-state-champions.jpg", w: 966, h: 756, alt: "Players in dark Sierra Canyon jerseys and their coaches pose on the court with the state championship trophy. The school's caption on the picture reads 2017-18 CIF State Champions, Sierra Canyon Trailblazers, Open Division.", caption: "The 2017-18 team with the Open Division trophy at Golden 1 Center, March 24, 2018. The words on the picture are the school's", pos: "50% 30%"},
    ]},
  {year: 2019, season: "2018-19", level: "league", coach: "Andre Chevalier", record: "32-3", note: "Gold Coast League, 6-0."},
  {year: 2019, season: "2018-19", level: "section", opponent: "Bishop Montgomery", score: "64-57", site: "California Baptist University", date: "2019-02-23", coach: "Andre Chevalier", record: "32-3", note: "Open Division, the first."},
  {year: 2019, season: "2018-19", level: "regional", opponent: "Mater Dei", score: "83-73", date: "2019-03-05", coach: "Andre Chevalier", record: "32-3", note: "Open Division."},
  {year: 2019, season: "2018-19", level: "state", opponent: "Sheldon", score: "76-52", site: "Golden 1 Center", date: "2019-03-09", coach: "Andre Chevalier", record: "32-3", note: "Open Division. The girls won their Open Division final the same night."},
  {year: 2020, season: "2019-20", level: "league", coach: "Andre Chevalier", record: "30-4", note: "Gold Coast League, 6-0."},
  {year: 2020, season: "2019-20", level: "section", opponent: "Mater Dei", score: "59-48", site: "The Pyramid, Long Beach State", date: "2020-02-28", coach: "Andre Chevalier", record: "30-4", note: "Open Division."},
  {year: 2020, season: "2019-20", level: "regional", opponent: "Etiwanda", score: "63-61", date: "2020-03-10", coach: "Andre Chevalier", record: "30-4", note: "Open Division. The state final against Sheldon was then cancelled."},
  {year: 2021, season: "2020-21", level: "league", coach: "Andre Chevalier", record: "16-2", note: "Gold Coast League, 6-0."},
  {year: 2022, season: "2021-22", level: "league", coach: "Andre Chevalier", record: "26-5", note: "Gold Coast League, 6-0."},
  {year: 2025, season: "2024-25", level: "regional", opponent: "Redondo Union", score: "74-68", date: "2025-03-11", coach: "Andre Chevalier", record: "27-7", note: "Division I."},
  {year: 2025, season: "2024-25", level: "state", opponent: "Lincoln (Stockton)", score: "58-53", site: "Golden 1 Center", date: "2025-03-14", coach: "Andre Chevalier", record: "27-7", note: "Division I. Won with a 9-1 closing run.",
    photos: [
      {src: "/photos/2025-state-champions.jpg", w: 1173, h: 1101, alt: "Sierra Canyon players in black jerseys and staff in white pose on the court with the state championship trophy, a net and their medals.", caption: "With the Division I trophy at Golden 1 Center, March 14, 2025. Part of the school's team photo", pos: "50% 30%"},
    ]},
  {year: 2026, season: "2025-26", level: "league", coach: "Andre Chevalier", record: "30-1", note: "Mission League, 7-0."},
  {year: 2026, season: "2025-26", level: "section", opponent: "Harvard-Westlake", score: "59-53", site: "Toyota Arena, Ontario", date: "2026-02-28", coach: "Andre Chevalier", record: "30-1", note: "Open Division. The girls won their Open Division final the same night, a first in CIF history per the school."},
  {year: 2026, season: "2025-26", level: "regional", opponent: "Harvard-Westlake", score: "63-57", date: "2026-03-10", coach: "Andre Chevalier", record: "30-1", note: "Open Division."},
  {year: 2026, season: "2025-26", level: "state", opponent: "Salesian", score: "78-70", site: "Golden 1 Center", date: "2026-03-14", coach: "Andre Chevalier", record: "30-1", note: "Open Division. Trailed 16-10 after one quarter, led 34-33 at the half and 56-44 after three."},
];

// Finals that did not end with a banner.
export const deepRuns = [
  { year: 2010, what: "CIF-SS Division 5A final", note: "Lost to Besant Hill 55-45 at Colony HS." },
  { year: 2016, what: "CIF-SS Open Division final", note: "Lost to Chino Hills 105-83 at Honda Center." },
  { year: 2018, what: "CIF-SS Open Division final", note: "Lost to Mater Dei 55-53 at Cal State Long Beach, three weeks before the state title." },
  { year: 2020, what: "State Open Division final", note: "Regional champions at 30-4. The state final against Sheldon was cancelled, and the school's own table prints 2020 with an asterisk." },
  { year: 2021, what: "CIF-SS Open Division final", note: "Lost to Centennial (Corona) at Sierra Canyon on June 11, 2021, per the CIF-SS record book." },
  { year: 2022, what: "State Open regional final", note: "Lost at Centennial (Corona) 83-59." },
  { year: 2023, what: "State Division I regional final", note: "Lost at Notre Dame (Sherman Oaks) 80-61." },
];

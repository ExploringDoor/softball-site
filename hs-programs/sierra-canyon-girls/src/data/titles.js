// CHAMPIONSHIPS. Written by _work/convert2.py from research/data.json (titles). Counts match the school's own line:
// 5 state, 5 regional, 4 CIF-SS, 11 league. In season tournaments are minor: listed, never counted.
export const levels = [
  { key: "state", label: "CIF State Champions", short: "CIF State", plural: "CIF State championships", one: "CIF State championship" },
  { key: "regional", label: "Southern California Regional Champions", short: "SoCal Regional", plural: "Southern California regional titles", one: "Southern California regional title" },
  { key: "section", label: "CIF Southern Section Champions", short: "CIF-SS", plural: "CIF Southern Section titles", one: "CIF Southern Section title" },
  { key: "league", label: "League Champions", short: "League", plural: "league titles", one: "league title" },
  // Not a banner and never counted: exactly what ESPN printed on April 12, 2023.
  { key: "ranking", label: "No. 1 in ESPN's final ranking", short: "ESPN ranking", word: "No. 1", plural: "No. 1 finishes in ESPN's final ranking", one: "No. 1 finish in ESPN's final ranking", minor: true },
  { key: "tournament", label: "Tournament Champions", short: "Tourna\u00ADment", plural: "in season tournaments", one: "in season tournament", minor: true },
];

export const titles = [
  { year: 2008, level: "league", season: "2007-08", note: "Delphic League. Year as the school lists it. MaxPreps shows second place in 2007-08 and first place in 2008-09 and 2009-10", record: "23-6" },
  { year: 2009, level: "section", season: "2008-09", opponent: "Hesperia Christian", score: "62-36", site: "Mater Dei High School", date: "2009-03-07", cls: "Division VIAA", note: "The first CIF-SS title for any Sierra Canyon team", record: "25-5" },
  { year: 2009, level: "league", season: "2008-09", note: "Delphic League. Year as the school lists it. MaxPreps shows second place in 2007-08 and first place in 2008-09 and 2009-10", record: "25-5" },
  { year: 2013, level: "state", season: "2012-13", opponent: "Pinewood", score: "47-33", date: "2013-03-22", site: "Sleep Train Arena, Sacramento", cls: "Division V", coach: "Alicia Komaki", record: "27-9" },
  { year: 2013, level: "regional", season: "2012-13", opponent: "Horizon Christian Academy", score: "63-62", date: "2013-03-16", cls: "Division V", coach: "Alicia Komaki", record: "27-9" },
  { year: 2013, level: "section", season: "2012-13", opponent: "Village Christian (Sun Valley)", score: "72-26", date: "2013-03-02", site: "Mater Dei High School", cls: "Division 5AA", coach: "Alicia Komaki", record: "27-9" },
  { year: 2014, level: "state", season: "2013-14", opponent: "Justin-Siena", score: "64-37", date: "2014-03-29", site: "Sleep Train Arena, Sacramento", cls: "Division IV", coach: "Alicia Komaki", record: "28-4" },
  { year: 2014, level: "regional", season: "2013-14", opponent: "Serra (Gardena)", score: "59-52", date: "2014-03-22", cls: "Division IV", coach: "Alicia Komaki", record: "28-4" },
  { year: 2015, level: "state", season: "2014-15", opponent: "Brookside Christian", score: "69-56", date: "2015-03-28", site: "Sleep Train Arena, Sacramento", cls: "Division IV", coach: "Alicia Komaki", record: "25-5" },
  { year: 2015, level: "regional", season: "2014-15", opponent: "Oaks Christian", score: "49-37", date: "2015-03-21", cls: "Division IV", coach: "Alicia Komaki", record: "25-5" },
  { year: 2015, level: "league", season: "2014-15", note: "Gold Coast League", coach: "Alicia Komaki", record: "25-5" },
  { year: 2017, level: "tournament", season: "2016-17", name: "Doc Larson Invitational", opponent: "Wasilla", score: "66-37", note: "Wasilla, Alaska. From the school's story of Jan. 23, 2017", coach: "Alicia Komaki" },
  { year: 2019, level: "state", season: "2018-19", opponent: "Pinewood", score: "69-51", date: "2019-03-09", site: "Golden 1 Center, Sacramento", cls: "Open Division", coach: "Alicia Komaki", record: "33-1", photos: [{ src: "/photos/2019-state-champions.jpg", w: 800, h: 533, alt: "The 2018-19 team and coaches with the state championship trophy on the court at Golden 1 Center", caption: "CIF State Open Division champions at Golden 1 Center, March 9, 2019. Picture and lettering from the school's athletics site" }] },
  { year: 2019, level: "regional", season: "2018-19", opponent: "Clovis West", score: "74-70", date: "2019-03-05", site: "Buchanan High School", cls: "Open Division", coach: "Alicia Komaki", note: "Trailed by at least 20 in the first half", record: "33-1" },
  { year: 2019, level: "league", season: "2018-19", note: "Gold Coast League", coach: "Alicia Komaki", record: "33-1" },
  { year: 2020, level: "league", season: "2019-20", note: "Gold Coast League", coach: "Alicia Komaki", record: "25-7" },
  { year: 2021, level: "league", season: "2020-21", note: "Gold Coast League", coach: "Alicia Komaki", record: "18-5" },
  { year: 2022, level: "state", season: "2021-22", opponent: "Archbishop Mitty", score: "85-61", date: "2022-03-12", site: "Golden 1 Center, Sacramento", cls: "Open Division", coach: "Alicia Komaki", record: "30-2" },
  { year: 2022, level: "regional", season: "2021-22", opponent: "Etiwanda", score: "60-51", date: "2022-03-08", site: "Etiwanda High School", cls: "Open Division", coach: "Alicia Komaki", record: "30-2" },
  { year: 2022, level: "league", season: "2021-22", note: "Gold Coast League", coach: "Alicia Komaki", record: "30-2" },
  { year: 2023, level: "section", season: "2022-23", opponent: "Etiwanda", score: "70-57", date: "2023-02-25", site: "Honda Center, Anaheim", cls: "Open Division", coach: "Alicia Komaki", note: "The first Open Division title. The team was 30-0", record: "31-1", photos: [{ src: "/photos/2023-team-plaque.jpg", w: 1396, h: 786, alt: "The 2022-23 team and coaches with a CIF champions plaque dated 2023 on an arena floor", caption: "The 2022-23 team with its 2023 CIF champions plaque. Picture from the school's School of Champions page" }] },
  { year: 2023, level: "league", season: "2022-23", note: "Mission League", coach: "Alicia Komaki", record: "31-1" },
  { year: 2023, level: "ranking", season: "2022-23", note: "ESPN's final SCNext Top 25 of April 12, 2023 lists Sierra Canyon first at 31-1", coach: "Alicia Komaki", record: "31-1" },
  { year: 2023, level: "tournament", season: "2023-24", name: "Harvard-Westlake tournament", opponent: "Santiago (Corona)", score: "72-52", date: "2023-11-18", coach: "Alicia Komaki" },
  { year: 2023, level: "tournament", season: "2023-24", name: "West Coast Jamboree", opponent: "Folsom", score: "68-57", date: "2023-12-30", site: "Dublin High School", note: "Alicia Komaki's 300th win, as the school reports it", coach: "Alicia Komaki" },
  { year: 2024, level: "league", season: "2023-24", note: "Mission League", coach: "Alicia Komaki", record: "31-3" },
  { year: 2025, level: "league", season: "2024-25", note: "Mission League", coach: "Alicia Komaki", record: "28-3" },
  { year: 2026, level: "section", season: "2025-26", opponent: "Ontario Christian", score: "69-62", date: "2026-02-28", site: "Toyota Arena, Ontario", cls: "Open Division", coach: "Alicia Komaki", note: "Trailed 56-51 after three quarters and won the fourth 18-6", record: "30-3", photos: [{ src: "/photos/2026-section-title.jpg", w: 1023, h: 682, alt: "The 2025-26 team in gray champions shirts around a CIF champions plaque dated 2026 on an arena floor", caption: "CIF-SS Open Division champions, Feb. 28, 2026. Picture from the school's Flickr album" }] },
  { year: 2026, level: "league", season: "2025-26", note: "Mission League", coach: "Alicia Komaki", record: "30-3" },
  { year: 2026, level: "tournament", season: "2026-27", name: "'Iolani Classic", opponent: "South Shore (New York)", score: "60-40", date: "2026-12-12", site: "Honolulu", coach: "Alicia Komaki" },
  { year: 2026, level: "tournament", season: "2026-27", name: "Tarkanian Classic", note: "As the school reports it. MaxPreps lists four wins in Las Vegas from Dec. 18 to 22", coach: "Alicia Komaki" },
];

// Finals lost. Four section finals (the school lists three; CIF-SS also lists 2008) and two regional finals.
export const deepRuns = [
  { year: 2008, what: "CIF-SS Division VA final", note: "Crossroads 63, Sierra Canyon 50 at The Walter Pyramid. Listed by CIF-SS, not on the school's own list of finals." },
  { year: 2019, what: "CIF-SS Open Division final", note: "Windward 73, Sierra Canyon 58 at California Baptist University, Feb. 23, 2019. The only loss of a 33-1 season." },
  { year: 2022, what: "CIF-SS Open Division final", note: "Etiwanda 69, Sierra Canyon 57 at Etiwanda High School, Feb. 26, 2022." },
  { year: 2023, what: "Southern California Open regional final", note: "Etiwanda 55, Sierra Canyon 54 at Sierra Canyon, March 7, 2023. The only loss of a 31-1 season." },
  { year: 2024, what: "CIF-SS Open Division final", note: "Etiwanda 65, Sierra Canyon 44 at California Baptist University, Feb. 23, 2024." },
  { year: 2024, what: "Southern California Open regional final", note: "Etiwanda 54, Sierra Canyon 51, March 5, 2024." },
];

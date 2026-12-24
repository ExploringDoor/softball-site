// CHAMPIONSHIPS
// levels: the kinds of title this program hangs banners for, biggest first.
//   key      used by each title below
//   label    the words on the banner
//   short    two or three letters for small banners
//   plural   used in counts ("20 conference titles")
//   chase    true adds a "next one" bar to the home page
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship", chase: true },
  { key: "district", label: "District Champions", short: "District", plural: "district titles", one: "district title", chase: true },
  { key: "league", label: "Conference Champions", short: "SVC", plural: "conference titles", one: "conference title", chase: true },
];

// One entry per title. year is the calendar year the season ended.
// Optional: opponent and score of the title game, site, record, coach, note.
// List only titles a source confirms, and count them against the source.
// PLACEHOLDER rows for a made up program. Replace all of them.
export const titles = [
  {year: 1968, season: "1967-68", level: "league", coach: "Walt Placeholder", record: "15-4"},
  {year: 1969, season: "1968-69", level: "district", coach: "Walt Placeholder", record: "15-3", opponent: "Lorem Ridge", score: "56-52"},
  {year: 1969, season: "1968-69", level: "league", coach: "Walt Placeholder", record: "15-3"},
  {year: 1974, season: "1973-74", level: "league", coach: "Walt Placeholder", record: "16-5"},
  {year: 1983, season: "1982-83", level: "league", coach: "Ray Example", record: "20-7"},
  {year: 1986, season: "1985-86", level: "league", coach: "Ray Example", record: "22-6"},
  {year: 1987, season: "1986-87", level: "state", coach: "Ray Example", record: "22-3", opponent: "Ipsum Catholic", score: "66-57", site: "State Arena"},
  {year: 1987, season: "1986-87", level: "district", coach: "Ray Example", record: "22-3", opponent: "Example Central", score: "69-44"},
  {year: 1987, season: "1986-87", level: "league", coach: "Ray Example", record: "22-3"},
  {year: 1988, season: "1987-88", level: "district", coach: "Ray Example", record: "22-6", opponent: "Lorem Ridge", score: "66-53"},
  {year: 1988, season: "1987-88", level: "league", coach: "Ray Example", record: "22-6"},
  {year: 1993, season: "1992-93", level: "league", coach: "Ray Example", record: "22-3"},
  {year: 1996, season: "1995-96", level: "league", coach: "Ray Example", record: "24-5"},
  {year: 2001, season: "2000-01", level: "league", coach: "Dana Standin", record: "20-4"},
  {year: 2002, season: "2001-02", level: "district", coach: "Dana Standin", record: "21-4", opponent: "Placeholder Prep", score: "55-51"},
  {year: 2002, season: "2001-02", level: "league", coach: "Dana Standin", record: "21-4"},
  {year: 2007, season: "2006-07", level: "league", coach: "Dana Standin", record: "20-4"},
  {year: 2011, season: "2010-11", level: "league", coach: "Dana Standin", record: "20-6"},
  {year: 2016, season: "2015-16", level: "league", coach: "Chris Sample", record: "22-6"},
  {year: 2018, season: "2017-18", level: "league", coach: "Chris Sample", record: "19-6"},
  {year: 2019, season: "2018-19", level: "state", coach: "Chris Sample", record: "23-1", opponent: "Specimen East", score: "62-51", site: "State Arena"},
  {year: 2019, season: "2018-19", level: "district", coach: "Chris Sample", record: "23-1", opponent: "Test Valley", score: "60-41"},
  {year: 2019, season: "2018-19", level: "league", coach: "Chris Sample", record: "23-1"},
  {year: 2022, season: "2021-22", level: "league", coach: "Chris Sample", record: "22-5"},
  {year: 2023, season: "2022-23", level: "district", coach: "Chris Sample", record: "22-5", opponent: "Test Valley", score: "58-48"},
  {year: 2023, season: "2022-23", level: "league", coach: "Chris Sample", record: "22-5"},
  {year: 2025, season: "2024-25", level: "league", coach: "Chris Sample", record: "24-4"},
  {year: 2026, season: "2025-26", level: "district", coach: "Chris Sample", record: "24-5", opponent: "Placeholder Prep", score: "60-48"},
  {year: 2026, season: "2025-26", level: "league", coach: "Chris Sample", record: "24-5"},
];

// Deep runs that did not end with a banner (state finals lost, final fours).
// Shown under the banner wall. Leave [] to drop the block.
export const deepRuns = [
  { year: 1996, what: "State semifinal", note: "Placeholder note about the run." },
  { year: 2011, what: "State final", note: "Placeholder note about the run." },
];

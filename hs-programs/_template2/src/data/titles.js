// CHAMPIONSHIPS
// levels: the kinds of title this program hangs banners for, biggest first.
//   key      used by each title below
//   label    the words for one title ("State Champions")
//   short    two or three words for small banners
//   word     the bottom word on the banner when it is not "Champions" (optional)
//            A banner is about 75px wide on a phone. Mark where a word of more than eleven
//            letters may split: "Super\u00ADsectional"
//   plural   used in counts ("20 conference titles"), one: the same for a single title
//   minor    true for a kind that is not a championship banner (an in season tournament, first
//            place in a division): listed with its years, never a big number and never added
//            into a count of championships
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "district", label: "District Champions", short: "District", plural: "district titles", one: "district title" },
  { key: "league", label: "Conference Champions", short: "SVC", plural: "conference titles", one: "conference title" },
];

// One entry per title. year is the calendar year it was won, season the season it belongs
// to. A league or state title of 2018-19 is 2019. A tournament won in November or December
// keeps that year: December 28, 2024 is year 2024, season "2024-25". Two tournaments won in
// one year are two rows of the same level.
//   required   year, season, level
//   optional   opponent and score of the title game, site, date "2019-03-23", record, coach, note
//   photos     pictures of that title: [{ src, w, h, alt, caption, who: ["First Last"] }]
//              A bigger set from the same night goes in albums.js with the same year
//              and level; the two are shown together. Every title with a picture gets
//              its own "Title nights" block on the Championships page, and its banner
//              opens the pictures.
// List only titles a source confirms, and count them against the source.
// PLACEHOLDER rows for a made up program. Replace all of them.
export const titles = [
  { year: 1968, season: "1967-68", level: "league", coach: "Walt Placeholder", record: "15-4" },
  { year: 1969, season: "1968-69", level: "district", coach: "Walt Placeholder", record: "15-3", opponent: "Lorem Ridge", score: "56-52" },
  { year: 1969, season: "1968-69", level: "league", coach: "Walt Placeholder", record: "15-3" },
  { year: 1974, season: "1973-74", level: "league", coach: "Walt Placeholder", record: "16-5" },
  { year: 1983, season: "1982-83", level: "league", coach: "Ray Example", record: "20-7" },
  { year: 1986, season: "1985-86", level: "league", coach: "Ray Example", record: "22-6" },
  { year: 1987, season: "1986-87", level: "state", coach: "Ray Example", record: "22-3", opponent: "Ipsum Catholic", score: "66-57", site: "State Arena", date: "1987-03-21" },
  { year: 1987, season: "1986-87", level: "district", coach: "Ray Example", record: "22-3", opponent: "Example Central", score: "69-44" },
  { year: 1987, season: "1986-87", level: "league", coach: "Ray Example", record: "22-3" },
  { year: 1988, season: "1987-88", level: "district", coach: "Ray Example", record: "22-6", opponent: "Lorem Ridge", score: "66-53" },
  { year: 1988, season: "1987-88", level: "league", coach: "Ray Example", record: "22-6" },
  { year: 1993, season: "1992-93", level: "league", coach: "Ray Example", record: "22-3" },
  { year: 1996, season: "1995-96", level: "league", coach: "Ray Example", record: "24-5" },
  { year: 2001, season: "2000-01", level: "league", coach: "Dana Standin", record: "20-4" },
  { year: 2002, season: "2001-02", level: "district", coach: "Dana Standin", record: "21-4", opponent: "Placeholder Prep", score: "55-51" },
  { year: 2002, season: "2001-02", level: "league", coach: "Dana Standin", record: "21-4" },
  { year: 2007, season: "2006-07", level: "league", coach: "Dana Standin", record: "20-4" },
  { year: 2011, season: "2010-11", level: "league", coach: "Dana Standin", record: "20-6" },
  { year: 2016, season: "2015-16", level: "league", coach: "Chris Sample", record: "22-6" },
  { year: 2018, season: "2017-18", level: "league", coach: "Chris Sample", record: "19-6" },
  { year: 2019, season: "2018-19", level: "state", coach: "Chris Sample", record: "23-1", opponent: "Specimen East", score: "62-51", site: "State Arena", date: "2019-03-23",
    photos: [
      { src: "/photos/placeholder-title-1.svg", w: 1500, h: 1000, alt: "The 2018-19 team with the state trophy at center court", caption: "The team and the trophy at State Arena" },
      { src: "/photos/placeholder-title-2.svg", w: 1000, h: 1400, alt: "A player on a ladder cuts down the net", caption: "Taylor Proxy cuts the net", who: ["Taylor Proxy"] },
    ] },
  { year: 2019, season: "2018-19", level: "district", coach: "Chris Sample", record: "23-1", opponent: "Test Valley", score: "60-41" },
  { year: 2019, season: "2018-19", level: "league", coach: "Chris Sample", record: "23-1" },
  { year: 2022, season: "2021-22", level: "league", coach: "Chris Sample", record: "22-5" },
  { year: 2023, season: "2022-23", level: "district", coach: "Chris Sample", record: "22-5", opponent: "Test Valley", score: "58-48" },
  { year: 2023, season: "2022-23", level: "league", coach: "Chris Sample", record: "22-5" },
  { year: 2025, season: "2024-25", level: "league", coach: "Chris Sample", record: "24-4", opponent: "Filler Tech", score: "53-37" },
  { year: 2026, season: "2025-26", level: "district", coach: "Chris Sample", record: "24-5", opponent: "Filler Tech", score: "66-49", site: "Sample Arena", date: "2026-02-16" },
  { year: 2026, season: "2025-26", level: "league", coach: "Chris Sample", record: "24-5", opponent: "Standin North", score: "62-48" },
];

// Deep runs that did not end with a banner (state finals lost, final fours).
// Shown under the banner wall. Leave [] to drop the block.
export const deepRuns = [
  { year: 1996, what: "State semifinal", note: "Placeholder note about the run." },
  { year: 2011, what: "State final", note: "Placeholder note about the run." },
];

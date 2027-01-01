// HEAD TO HEAD (optional page, flags.pages.rivalry)
// Records against opponents. The page has a search box. Leave series [] and the page is
// dropped from the menu.
//   opp, w, l   the record. Leave w and l out when nobody has added it up: a series with a note or
//               meetings then stands on top without a record, and the table leaves it out
//   source      who prints that record ("the league record book"), through: "2025-26" (optional).
//               WITH a source the record stands in big type. WITHOUT one it is your own count
//               from the games on record: it shows as a small line and in the table, and the
//               page says it was counted here. Then always say what it covers in what
//   what        what the record covers when it is not all time: "Since 2007-08", "In the playoffs"
//   first       year of the first meeting (optional)
//   rival       true puts the series on top, with name, note and meetings
//   meetings    recent games, newest first: { date, us, them, ot, site "H" / "A" / "N" }. The page
//               shows eight and a button for the rest
// PLACEHOLDER rows for a made up program. Replace all of them.

export const series = [
  { opp: "Sample Valley", w: 71, l: 48, first: 1961, source: "the conference record book", through: "2025-26", rival: true, name: "The Valley Game",
    note: "Placeholder: the oldest series on the schedule, played every season since 1961.",
    meetings: [
      { date: "2026-12-08", us: 61, them: 55, site: "A" },
      { date: "2026-02-20", us: 77, them: 74, ot: 1, site: "N" },
      { date: "2026-01-19", us: 64, them: 44, site: "H" },
      { date: "2025-12-10", us: 74, them: 69, site: "H" },
    ]},
  { opp: "Mock Heights", rival: true, note: "Placeholder: nobody has added up this series, so the page tells the story and lists the games it knows.",
    meetings: [
      { date: "2026-02-24", us: 64, them: 43, site: "N" },
      { date: "2025-12-14", us: 61, them: 72, site: "A" },
      { date: "2025-02-26", us: 60, them: 76, site: "N" },
    ]},
  { opp: "Lorem Ridge", w: 52, l: 39, first: 1964, source: "the conference record book" },
  { opp: "Demo Academy", w: 44, l: 21, first: 1975, source: "the conference record book" },
  { opp: "Test Valley", w: 40, l: 33, first: 1966, source: "the conference record book" },
  { opp: "Example Central", w: 31, l: 30, first: 1962, source: "the conference record book" },
  { opp: "Filler Tech", w: 29, l: 11, what: "Since 1987-88" },
  { opp: "Standin North", w: 27, l: 14, first: 1990, source: "the conference record book" },
  { opp: "Placeholder Prep", w: 12, l: 19, first: 1979, source: "the conference record book" },
  { opp: "Ipsum Catholic", w: 9, l: 13, what: "Since 1987" },
];

// The line under the page title. "" and the page says how many opponents it has a record for.
// It never says "everyone they have played" unless a source covers every opponent.
export const seriesSub = "";
// One line under the table: where the records come from, what they cover, through which day.
// "" and the page names the rows that were counted here.
export const seriesNote = "";

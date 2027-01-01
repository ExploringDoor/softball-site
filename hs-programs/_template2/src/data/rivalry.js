// HEAD TO HEAD (optional page, flags.pages.rivalry)
// Records against opponents, from a source that lists them. The page has a search
// box. Leave series [] and the page is dropped from the menu.
//   opp, w, l   the record. Leave w and l out when nobody has added it up: a series with a note or
//               meetings then stands on top without a record, and the table leaves it out
//   what        what the record covers when it is not all time: "Since 2007-08", "In the playoffs" (optional)
//   first       year of the first meeting (optional)
//   rival       true puts the series on top, with name, note and meetings
//   meetings    recent games, newest first: { date, us, them, ot, site "H" / "A" / "N" }
// PLACEHOLDER rows for a made up program. Replace all of them.

export const series = [
  { opp: "Sample Valley", w: 71, l: 48, first: 1961, rival: true, name: "The Valley Game",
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
  { opp: "Lorem Ridge", w: 52, l: 39, first: 1964 },
  { opp: "Demo Academy", w: 44, l: 21, first: 1975 },
  { opp: "Test Valley", w: 40, l: 33, first: 1966 },
  { opp: "Example Central", w: 31, l: 30, first: 1962 },
  { opp: "Filler Tech", w: 29, l: 11, what: "Since 1987-88" },
  { opp: "Standin North", w: 27, l: 14, first: 1990 },
  { opp: "Placeholder Prep", w: 12, l: 19, first: 1979 },
  { opp: "Ipsum Catholic", w: 9, l: 13, first: 1987 },
];

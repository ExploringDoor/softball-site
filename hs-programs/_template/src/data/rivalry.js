// HEAD TO HEAD (optional page, flags.pages.rivalry)
// All time records against opponents, from a source that lists them. The page
// has a search box. Leave series [] and the page is dropped from the menu.
//   opp, w, l, first (year of the first meeting, optional), last (latest result in words, optional)
//   rival: true puts the series on top with its name and recent meetings
//   meetings: recent games, newest first: { date, us, them, site }
// PLACEHOLDER rows for a made up program. Replace all of them.

export const series = [
  { opp: "Sample Valley", w: 71, l: 48, first: 1961, rival: true, name: "The Valley Game",
    note: "Placeholder: the oldest series on the schedule, played every season since 1961.",
    meetings: [
      { date: "2026-12-08", us: 61, them: 55, site: "A" },
      { date: "2026-02-06", us: 70, them: 64, site: "H" },
      { date: "2025-12-10", us: 74, them: 69, site: "H" },
      { date: "2025-01-21", us: 58, them: 61, site: "A" },
    ]},
  { opp: "Lorem Ridge", w: 52, l: 39, first: 1964 },
  { opp: "Demo Academy", w: 44, l: 21, first: 1975 },
  { opp: "Test Valley", w: 40, l: 33, first: 1966 },
  { opp: "Example Central", w: 31, l: 30, first: 1962 },
  { opp: "Filler Tech", w: 29, l: 11, first: 1988 },
  { opp: "Standin North", w: 27, l: 14, first: 1990 },
  { opp: "Placeholder Prep", w: 12, l: 19, first: 1979 },
  { opp: "Ipsum Catholic", w: 9, l: 13, first: 1987 },
];

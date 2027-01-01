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
// Built from research/data.json by _work/convert.py. No source prints a series record against any
// of these four, so none is given: the story and the games found stand without one.

export const series = [
  { opp: "Bergen Catholic", rival: true, note: "The rival from Oradell. The two share the Big North United Division and met in the Bergen County Jamboree finals of 2007, 2017, 2018 and 2023 and in the 2017 sectional final, which Don Bosco won by a point. The games below are the ones from the six seasons whose game lists were read.", meetings: [{ date: "2026-02-03", us: 54, them: 72 }, { date: "2026-01-06", us: 36, them: 60 }, { date: "2025-03-10", us: 49, them: 58 }, { date: "2025-02-16", us: 44, them: 59 }, { date: "2025-02-04", us: 51, them: 47 }, { date: "2025-01-07", us: 49, them: 63 }, { date: "2024-02-06", us: 65, them: 52 }, { date: "2024-01-11", us: 60, them: 46 }, { date: "2018-03-05", us: 71, them: 48 }, { date: "2018-02-06", us: 61, them: 59 }, { date: "2018-01-16", us: 49, them: 52 }, { date: "2017-03-07", us: 60, them: 59 }, { date: "2017-02-02", us: 66, them: 61 }, { date: "2017-01-13", us: 62, them: 67 }, { date: "2016-02-02", us: 61, them: 44 }, { date: "2016-01-19", us: 52, them: 61 }] },
  { opp: "St. Joseph Regional", rival: true, note: "The division rival from Montvale. The two met in the Jamboree finals of 2005 and 2006 and in the state tournament in 2016, 2017, 2024 and 2026.", meetings: [{ date: "2026-02-26", us: 71, them: 30 }, { date: "2026-02-19", us: 56, them: 20 }, { date: "2026-01-20", us: 65, them: 46 }, { date: "2025-02-24", us: 52, them: 55 }, { date: "2025-01-21", us: 51, them: 56 }, { date: "2024-02-26", us: 65, them: 36 }, { date: "2024-01-30", us: 62, them: 24 }, { date: "2024-01-04", us: 54, them: 45 }, { date: "2023-01-31", us: 61, them: 26 }, { date: "2023-01-05", us: 67, them: 42 }, { date: "2022-01-13", us: 67, them: 36 }, { date: "2018-02-08", us: 67, them: 47 }, { date: "2018-01-09", us: 72, them: 50 }, { date: "2017-03-04", us: 43, them: 40 }, { date: "2017-02-07", us: 58, them: 46 }, { date: "2017-01-06", us: 48, them: 45 }, { date: "2016-03-07", us: 69, them: 58 }, { date: "2016-02-26", us: 54, them: 69 }, { date: "2006-02-20", us: 60, them: 56 }] },
  { opp: "St. Peter's Prep", rival: true, note: "Beaten in the North Non-Public A finals of 2018 and 2024.", meetings: [{ date: "2026-01-10", us: 38, them: 48 }, { date: "2025-01-26", us: 34, them: 53 }, { date: "2024-03-04", us: 56, them: 42 }, { date: "2018-03-08", us: 60, them: 59 }] },
  { opp: "Teaneck", rival: true, note: "The other Jamboree power of the county. Teaneck beat Don Bosco in the 2014 final.", meetings: [{ date: "2025-12-19", us: 59, them: 70 }, { date: "2024-01-18", us: 78, them: 62 }, { date: "2016-02-21", us: 67, them: 57 }, { date: "2014", won: false }] },
];

export const seriesSub = "The Ironmen against the four teams they meet when it matters.";
export const seriesNote = "";

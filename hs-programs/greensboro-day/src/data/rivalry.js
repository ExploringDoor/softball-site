// HEAD TO HEAD. Facts from research/data.json (rivalries, titles, runnerUps, schedule, lastSeason).
// No source prints a series record against anybody. The records below cover only the finals named in `what`,
// counted here from the games on this site, so they show as small lines.
export const series = [
  { opp: "Wesleyan Christian Academy", w: 3, l: 2, what: "In state finals, 2013 to 2018", rival: true,
    note: "The school's own 2018 season review calls Wesleyan the arch rival. The two met in the NCISAA 3A final five times in six years: Wesleyan won in 2013 and 2014, Greensboro Day in 2015, 2017 and 2018. They also met in the final of the 2025 AAR Invitational.",
    meetings: [
      { date: "2026-02-07", us: 75, them: 32, site: "H" },
      { date: "2026-01-09", us: 78, them: 49, site: "A" },
      { date: "2025-12-20", us: 72, them: 43, site: "N" },
      { date: "2018-02", us: 67, them: 53, site: "N" },
      { date: "2017-02-25", us: 63, them: 60, site: "N" },
      { date: "2015-02-28", us: 44, them: 34, site: "N" },
      { date: "2014-02-22", us: 46, them: 53, site: "N" },
      { date: "2013-02-23", us: 49, them: 59, site: "N" },
    ]},
  { opp: "Concord Academy", w: 3, l: 0, what: "In state finals, 2023 to 2026", rival: true,
    note: "Three state finals in four years, all won by Greensboro Day: 58-56 in 2023, 46-39 in 2025 and 62-34 in 2026.",
    meetings: [
      { date: "2026-11-07", us: 65, them: 42 },
      { date: "2026-02-27", us: 62, them: 34, site: "N" },
      { date: "2025-12-06", us: 63, them: 56, site: "H" },
      { date: "2025-02-22", us: 46, them: 39, site: "N" },
      { date: "2024-11-23", us: 48, them: 54 },
      { date: "2023-02-25", us: 58, them: 56, site: "N" },
    ]},
  { opp: "Dudley", w: 8, l: 3, what: "In holiday invitational finals, 1987 to 2026", rival: true,
    note: "The opponent the Bengals have met most often in the final of Greensboro's holiday tournament: eleven times, from the overtime win of 1987 to the 73-38 final of December 30, 2026. The 1992 final is as the tournament's notes give it. Every one of them is on the Invitational page.",
    meetings: [
      { date: "2026-12-30", us: 73, them: 38, site: "N" },
    ]},
  { opp: "Christ School", w: 1, l: 2, what: "In state finals, 2007 to 2019", rival: true,
    note: "Three state finals and two semifinals. Christ School won the finals of 2007 and 2008, Greensboro Day the semifinals of 2013 and 2018 and the 4A final of 2019.",
    meetings: [
      { date: "2026-11-14", us: 66, them: 56 },
      { date: "2019-02-23", us: 67, them: 53, site: "N" },
      { date: "2008-02-23", us: 41, them: 50, site: "N" },
      { date: "2007-02-24", us: 49, them: 53, site: "N" },
    ]},
  { opp: "Forsyth Country Day", rival: true,
    note: "A conference opponent, and the opponent for two milestone wins: No. 600 in the 2004 state playoffs and No. 750 in 2009. Forsyth Country Day won the 2026 NCISAA 4A title in a season when Greensboro Day beat them twice.",
    meetings: [
      { date: "2026-12-01", us: 60, them: 57, site: "A" },
      { date: "2026-02-13", us: 73, them: 55, site: "A" },
      { date: "2026-01-06", us: 56, them: 53, site: "H" },
      { date: "2010-02-25", us: 63, them: 82 },
      { date: "2004-02-27", us: 61, them: 42, site: "N" },
    ]},
  { opp: "Caldwell Academy", rival: true,
    note: "A conference opponent from across Greensboro. Wins No. 1,100 and No. 1,200 both came against Caldwell.",
    meetings: [
      { date: "2026-12-29", us: 50, them: 44, site: "N" },
      { date: "2026-02-06", us: 84, them: 53, site: "N" },
      { date: "2026-01-13", us: 66, them: 64, site: "H" },
      { date: "2024-12-06", us: 66, them: 65 },
    ]},
];

export const seriesSub = "The opponents the Bengals keep meeting when a title is on the line.";
export const seriesNote = "Each record covers only the finals named under the opponent and was counted here from the games on this site. No source prints a series record against any opponent.";

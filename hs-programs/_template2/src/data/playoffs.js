// EVERY POSTSEASON GAME (optional page, on when this list has anything in it)
// League, section, district and state tournament games in one searchable list. The
// competition names and the filters are built from these rows, so any state association
// works. The big numbers on the page count rows (games, postseasons, finals). The won and
// lost sum of the rows is one small line: a list of games found is rarely every game.
//   year, season   2019, "2018-19"
//   comp           the competition, spelled the same every time: "Conference", "District", "State".
//                  The page puts the one with the most games first
//   round          "First round", "Semifinal", "Final". A round that names its bracket
//                  ("Regional final" in comp "Regional") prints once, not "Regional Regional final"
//   final          true for the game that decided the title
//   opp            opponent, spelled as everywhere else
//   us, them       the score, this program first. ot: 1 for overtime, 2 for double overtime
//   won            true or false, ONLY when the score is not known (leave us and them out)
//   place, date    "State Arena", "2019-03-23" (both optional)
//   cls            classification or bracket: "Class 5A" (optional)
// Leave [] to switch the page off.
// PLACEHOLDER rows for a made up program. Replace all of them.

export const postseason = [
  { year: 2026, season: "2025-26", comp: "State", round: "Quarterfinal", opp: "Proxy Park", us: 48, them: 66, date: "2026-02-27", cls: "Class 5A" },
  { year: 2026, season: "2025-26", comp: "State", round: "Second round", opp: "Mock Heights", us: 64, them: 43, date: "2026-02-24", cls: "Class 5A" },
  { year: 2026, season: "2025-26", comp: "State", round: "First round", opp: "Sample Valley", us: 77, them: 74, ot: 1, date: "2026-02-20", cls: "Class 5A" },
  { year: 2026, season: "2025-26", comp: "District", round: "Final", final: true, opp: "Filler Tech", us: 66, them: 49, place: "Sample Arena", date: "2026-02-16" },
  { year: 2026, season: "2025-26", comp: "District", round: "Semifinal", opp: "Demo Academy", us: 72, them: 63, date: "2026-02-12" },
  { year: 2026, season: "2025-26", comp: "Conference", round: "Final", final: true, opp: "Standin North", us: 62, them: 48, date: "2026-02-10" },
  { year: 2025, season: "2024-25", comp: "District", round: "Quarterfinal", opp: "Mock Heights", us: 60, them: 76, date: "2025-02-26" },
  { year: 2025, season: "2024-25", comp: "District", round: "First round", opp: "Sample Valley", us: 71, them: 50, date: "2025-02-22" },
  { year: 2025, season: "2024-25", comp: "Conference", round: "Final", final: true, opp: "Filler Tech", us: 53, them: 37, date: "2025-02-20" },
  { year: 2019, season: "2018-19", comp: "State", round: "Final", final: true, opp: "Specimen East", us: 62, them: 51, place: "State Arena", date: "2019-03-23", cls: "Class 5A" },
  { year: 2019, season: "2018-19", comp: "District", round: "Final", final: true, opp: "Test Valley", us: 60, them: 41 },
  { year: 2011, season: "2010-11", comp: "State", round: "Final", final: true, opp: "Ipsum Catholic", won: false, place: "State Arena" },
  { year: 1987, season: "1986-87", comp: "State", round: "Final", final: true, opp: "Ipsum Catholic", us: 66, them: 57, place: "State Arena", date: "1987-03-21" },
  { year: 1969, season: "1968-69", comp: "District", round: "Final", final: true, opp: "Lorem Ridge", us: 56, them: 52 },
];

// Postseason records A SOURCE PRINTS, for the big numbers. [] when nobody prints one.
//   { label: "State tournament", w: 70, l: 46, through: "2025-26", source: "the state association record book" }
export const postseasonTotals = [];

// Sources, years covered and what is missing, in one or two sentences. "" to drop it.
export const postseasonNote = "Placeholder: tournament brackets from the state association, 2019 on. Earlier games are the ones a story or a yearbook gives.";

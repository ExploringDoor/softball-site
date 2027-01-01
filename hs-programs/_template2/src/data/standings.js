// STANDINGS (optional page, flags.pages.standings)
// Copy the table from the league or the state association and say when.
// Leave groups [] and the page shows an honest note with a link to the schedule.
//   team, w, l (overall), cw, cl (league), us: true marks this program. Leave out what the
//   league does not print: a column without a single number does not show. Never add up a
//   table yourself from the scores you happened to find.
// PLACEHOLDER table for a made up league. Replace all of it.

export const standings = {
  asOf: "2026-12-23",
  source: "Placeholder: standings as published by the conference.",
  sourceUrl: "",
  groups: [
    { name: "North Division", teams: [
      { team: "Template High", w: 5, l: 1, cw: 3, cl: 0, us: true },
      { team: "Lorem Ridge", w: 4, l: 2, cw: 2, cl: 1 },
      { team: "Sample Valley", w: 4, l: 3, cw: 2, cl: 1 },
      { team: "Test Valley", w: 3, l: 3, cw: 1, cl: 2 },
      { team: "Filler Tech", w: 2, l: 4, cw: 1, cl: 2 },
      { team: "Standin North", w: 1, l: 5, cw: 0, cl: 3 },
    ]},
  ],
};

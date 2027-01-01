// THE SEASON THAT JUST ENDED, game by game.
// Shown on the Season Recap page. Leave games [] if no source has them: the page
// then shows the record from seasons.js and an honest note. Same keys as
// seasonDetail in seasons.js. Pictures come from albums.js and titles.js by season.
// PLACEHOLDER data for a made up program. Replace all of it.

export const lastSeason = {
  season: "2025-26",
  summary: [
    "Placeholder summary. The 2025-26 Zephyrs won the conference and the district and reached the state quarterfinals.",
    "A second paragraph goes here when the sources support one.",
  ],
  // who: a player or the team. what: the honor, word for word from the source.
  honors: [
    { who: "Jordan Example", what: "Conference Player of the Year" },
    { who: "Riley Placeholder", what: "All Conference first team" },
    { who: "Chris Sample", what: "Conference Coach of the Year" },
  ],
  // Season leaders, only when a source prints them. value is one number. A whole line
  // ("13 points, 8 rebounds") goes under the name instead.
  leaders: [
    { label: "Points per game", who: "Jordan Example", value: "18.4" },
    { label: "Rebounds per game", who: "Quinn Lorem", value: "8.1" },
    { label: "Assists per game", who: "Riley Placeholder", value: "5.2" },
  ],
  games: [
    {date: "2025-12-05", opp: "Demo Academy", site: "H", us: 62, them: 46, tag: "SVC", top: "Quinn Lorem 25"},
    {date: "2025-12-07", opp: "Filler Tech", site: "A", us: 72, them: 60, tag: "SVC", top: "Avery Standin 21"},
    {date: "2025-12-10", opp: "Sample Valley", site: "H", us: 74, them: 69, tag: "SVC", top: "Quinn Lorem 27"},
    {date: "2025-12-14", opp: "Mock Heights", site: "A", us: 61, them: 72, top: "Quinn Lorem 14"},
    {date: "2025-12-16", opp: "Proxy Park", site: "H", us: 47, them: 59, top: "Riley Placeholder 14"},
    {date: "2025-12-18", opp: "Lorem Ridge", site: "A", us: 66, them: 46, tag: "SVC", top: "Riley Placeholder 21"},
    {date: "2025-12-22", opp: "Specimen East", site: "H", us: 65, them: 56, top: "Avery Standin 16"},
    {date: "2025-12-25", opp: "Placeholder Prep", site: "A", us: 62, them: 60, top: "Jordan Example 18"},
    {date: "2025-12-27", opp: "Test Valley", site: "H", us: 43, them: 62, tag: "SVC", top: "Avery Standin 21"},
    {date: "2025-12-31", opp: "Example Central", site: "A", us: 52, them: 40, top: "Riley Placeholder 26"},
    {date: "2026-01-04", opp: "Ipsum Catholic", site: "H", us: 59, them: 52, top: "Avery Standin 23"},
    {date: "2026-01-08", opp: "Standin North", site: "A", us: 64, them: 51, tag: "SVC", top: "Avery Standin 26"},
    {date: "2026-01-12", opp: "Demo Academy", site: "H", us: 77, them: 72, tag: "SVC", top: "Jordan Example 27"},
    {date: "2026-01-15", opp: "Filler Tech", site: "A", us: 75, them: 77, tag: "SVC", top: "Avery Standin 23"},
    {date: "2026-01-19", opp: "Sample Valley", site: "H", us: 64, them: 44, tag: "SVC", top: "Avery Standin 23"},
    {date: "2026-01-21", opp: "Mock Heights", site: "A", us: 67, them: 63, top: "Avery Standin 20"},
    {date: "2026-01-23", opp: "Proxy Park", site: "H", us: 73, them: 71, top: "Quinn Lorem 28"},
    {date: "2026-01-25", opp: "Lorem Ridge", site: "A", us: 56, them: 43, tag: "SVC", top: "Quinn Lorem 27"},
    {date: "2026-01-28", opp: "Specimen East", site: "H", us: 67, them: 52, top: "Avery Standin 17"},
    {date: "2026-02-01", opp: "Placeholder Prep", site: "A", us: 69, them: 65, ot: 1, top: "Riley Placeholder 26"},
    {date: "2026-02-03", opp: "Test Valley", site: "H", us: 73, them: 62, tag: "SVC", top: "Avery Standin 22"},
    {date: "2026-02-05", opp: "Example Central", site: "A", us: 74, them: 56, top: "Quinn Lorem 14"},
    {date: "2026-02-08", opp: "Ipsum Catholic", site: "H", us: 54, them: 41, tag: "Conference semifinal", top: "Quinn Lorem 26"},
    {date: "2026-02-10", opp: "Standin North", site: "H", us: 62, them: 48, tag: "Conference final", top: "Avery Standin 14"},
    {date: "2026-02-12", opp: "Demo Academy", site: "N", us: 72, them: 63, tag: "District semifinal", top: "Avery Standin 28"},
    {date: "2026-02-16", opp: "Filler Tech", site: "N", us: 66, them: 49, tag: "District final", top: "Riley Placeholder 28"},
    {date: "2026-02-20", opp: "Sample Valley", site: "N", us: 77, them: 74, ot: 1, tag: "State first round", top: "Quinn Lorem 20"},
    {date: "2026-02-24", opp: "Mock Heights", site: "N", us: 64, them: 43, tag: "State second round", top: "Quinn Lorem 16"},
    {date: "2026-02-27", opp: "Proxy Park", site: "N", us: 48, them: 66, tag: "State quarterfinal", top: "Quinn Lorem 16"},
  ],
};

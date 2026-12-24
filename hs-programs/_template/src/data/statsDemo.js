// SAMPLE STATS (for the Team Room stats page)
// The stats page shows a made up team so no real player is ever attached to a
// made up number. Keep these names obviously fake. Change the seed to get a
// different sample season (every number on the page is worked out from one
// simulated play by play, so the totals always add up).

export const statsDemo = {
  seed: 7,
  games: 24,                 // games in the sample season
  quarterMinutes: 8,
  // Made up opponents for the sample season, played home and away.
  opponents: ["Sample Central", "Demo Valley", "Example Prep", "Placeholder Tech", "Mockup Ridge", "Standin East", "Filler Heights", "Proxy Academy", "Specimen North", "Tester Park", "Fixture Catholic", "Blank County"],
  // Ten players: number, name, and a rough role the simulator uses.
  players: [
    { num: "1", name: "Avery Sample", role: "guard", start: true },
    { num: "3", name: "Blake Example", role: "shooter", start: true },
    { num: "5", name: "Casey Demo", role: "wing", start: true },
    { num: "12", name: "Devon Mockup", role: "forward", start: true },
    { num: "21", name: "Ellis Standin", role: "big", start: true },
    { num: "2", name: "Finley Tryout", role: "guard" },
    { num: "10", name: "Gray Filler", role: "shooter" },
    { num: "15", name: "Harper Proxy", role: "wing" },
    { num: "23", name: "Indy Blank", role: "forward" },
    { num: "32", name: "Jules Fixture", role: "big" },
  ],
  // What each hustle play is worth. The real tool lets a coach set these.
  weights: { OR: 1, DR: 1, DEF: 1, STL: 1, BLK: 1, CHA: 1, CHG: 3, FB: 2, BT: 2 },
  energyGoal: 60,            // team hustle points a game
  keyTarget: 14,             // the "daily double": hold each of their two best scorers under this
};

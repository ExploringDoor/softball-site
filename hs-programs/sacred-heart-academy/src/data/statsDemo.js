// SAMPLE STATS (for the Team Room stats page)
// The stats page and the sample panel on every player page show a made up team, so
// no real player is ever attached to a made up number. These names stay as they are
// on a real site: they are obviously fake on purpose. Change the seed to get a
// different sample season (every number is worked out from one simulated play by
// play, so the totals always add up).

export const statsDemo = {
  seed: 7,
  games: 24,                 // games in the sample season
  quarterMinutes: 8,
  // Made up opponents for the sample season, played home and away. Three of the kit's names were changed
  // here: their last words (Central, Valley, Catholic) read like real opponents of this program.
  opponents: ["Sample Harbor", "Demo Lakeside", "Example Prep", "Pretend Tech", "Mockup Ridge", "Standin East", "Filler Heights", "Proxy Academy", "Specimen North", "Tester Park", "Fixture Ridgeview", "Blank County"],
  // Ten players: number, name, and a rough role the simulator uses.
  players: [
    { num: "1", name: "Nova Pretend", role: "guard", start: true },
    { num: "3", name: "Sky Fiction", role: "shooter", start: true },
    { num: "5", name: "Reed Invented", role: "wing", start: true },
    { num: "12", name: "Wren Madeup", role: "forward", start: true },
    { num: "21", name: "Sage Notreal", role: "big", start: true },
    { num: "2", name: "Robin Fable", role: "guard" },
    { num: "10", name: "Dale Imagined", role: "shooter" },
    { num: "15", name: "Onyx Mythic", role: "wing" },
    { num: "23", name: "Perry Phantom", role: "forward" },
    { num: "32", name: "Toby Storybook", role: "big" },
  ],
  // What each hustle play is worth. The real tool lets a coach set these.
  weights: { OR: 1, DR: 1, DEF: 1, STL: 1, BLK: 1, CHA: 1, CHG: 3, FB: 2, BT: 2 },
  energyGoal: 60,            // team hustle points a game
  keyTarget: 14,             // the "daily double": hold each of their two best scorers under this
};

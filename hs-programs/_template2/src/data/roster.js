// VARSITY ROSTER for the season named in site.season.
// Use only what the school, the state association or MaxPreps publishes: number,
// name, class, position, height. Nothing else about a player goes on the site.
// Leave the list [] and the page says the roster posts after tryouts.
//   num "3" (or "" when unknown), name, pos "G" / "F" / "C" (or ""), ht "6-2" (or ""), cls "Sr." "Jr." "So." "Fr." (or "")
//   slug  only when two players would share an address: "chris-smith-2"
// Every row gets its own page at /player/first-last. Photos, stats and honors for
// those pages live in players.js and are joined to this list by name.
// PLACEHOLDER players for a made up program. Replace all of them.

export const roster = [
  { num: "1", name: "Avery Sample", pos: "G", ht: "5-11", cls: "Jr." },
  { num: "2", name: "Blake Example", pos: "G", ht: "6-1", cls: "Sr." },
  { num: "3", name: "Casey Demo", pos: "G", ht: "6-0", cls: "So." },
  { num: "5", name: "Devon Mockup", pos: "F", ht: "6-4", cls: "Sr." },
  { num: "10", name: "Ellis Standin", pos: "G", ht: "6-2", cls: "Jr." },
  { num: "11", name: "Finley Tryout", pos: "F", ht: "6-5", cls: "Sr." },
  { num: "12", name: "Gray Filler", pos: "G", ht: "5-10", cls: "Fr." },
  { num: "15", name: "Harper Proxy", pos: "F", ht: "6-6", cls: "Jr." },
  { num: "21", name: "Indy Fixture", pos: "C", ht: "6-8", cls: "Sr." },
  { num: "23", name: "Jules Blank", pos: "F", ht: "6-3", cls: "So." },
  { num: "24", name: "Kit Specimen", pos: "G", ht: "6-0", cls: "Jr." },
  { num: "32", name: "Lane Draft", pos: "C", ht: "6-7", cls: "So." },
];

// Where the roster came from and when, shown under the table.
export const rosterSource = "Placeholder: roster as published by the school, December 2026.";

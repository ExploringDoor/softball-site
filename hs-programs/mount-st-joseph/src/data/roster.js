// VARSITY ROSTER for the season named in site.season.
// Use only what the school, the state association or MaxPreps publishes: number,
// name, class, position, height. Nothing else about a player goes on the site.
// Leave the list [] and the page says the roster posts after tryouts.
//   num "3" (or "" when unknown), name, pos "G" / "F" / "C" (or ""), ht "6-2" (or ""), cls "Sr." "Jr." "So." "Fr." (or "")
//   slug  only when two players would share an address: "chris-smith-2"
// Every row gets its own page at /player/first-last. Photos, stats and honors for
// those pages live in players.js and are joined to this list by name.

export const roster = [
  { num: "1", name: "Bryce Hudgins", pos: "G", ht: "6-1", cls: "Jr." },
  { num: "5", name: "Chauncey Word", pos: "G", ht: "5-10", cls: "Jr." },
  { num: "10", name: "Cam Johnson", pos: "G", ht: "6-1", cls: "Fr." },
  { num: "11", name: "Aaron Early Jr.", pos: "G", ht: "6-2", cls: "Jr." },
  { num: "12", name: "Henry Branch Jr.", pos: "G", ht: "6-5", cls: "So." },
  { num: "20", name: "Demetreiss Turner Jr.", pos: "G", ht: "6-1", cls: "Jr." },
  { num: "21", name: "Jared Fair", pos: "F", ht: "6-5", cls: "Sr." },
  { num: "23", name: "Jesse Mixon", pos: "F", ht: "6-5", cls: "Jr." },
  { num: "25", name: "Noah Butler", pos: "G", ht: "6-1", cls: "So." },
  { num: "30", name: "Cameron Clark", pos: "G", ht: "6-1", cls: "Jr." },
  { num: "31", name: "Ciar Word", pos: "F", ht: "6-4", cls: "So." },
  { num: "32", name: "Bryson Cofield", pos: "F", ht: "6-6", cls: "Fr." },
  { num: "33", name: "Khary Pitman", pos: "G", ht: "6-1", cls: "Jr." },
  { num: "35", name: "Kenneth Anthony", pos: "F", ht: "6-10", cls: "Sr." },
];

export const rosterSource = "Fourteen players as the Baltimore Catholic League listed them in its notes of December 24, 2026. The league prints both 35 and 55 for Kenneth Anthony. The school's team page does not post a roster.";

// VARSITY ROSTER for the season named in site.season.
// Use only what the school, the state association or MaxPreps publishes: number,
// name, class, position, height. Nothing else about a player goes on the site.
// Leave the list [] and the page says the roster posts after tryouts.
//   num "3" (or "" when unknown), name, pos "G" / "F" / "C" (or ""), ht "6-2" (or ""), cls "Sr." "Jr." "So." "Fr." (or "")
//   slug  only when two players would share an address: "chris-smith-2"
// Every row gets its own page at /player/first-last. Photos, stats and honors for
// those pages live in players.js and are joined to this list by name.
// Built from research/data.json by _work/convert.py. The MaxPreps list is partly last season's, so
// no class year and no height is shown, and the number MaxPreps gives Dylan McCarthy (24, retired
// on December 12, 2026) is left out. Positions: MaxPreps prints PG, SG, SF and PF.

export const roster = [
  { num: "0", name: "Branden Martucci", pos: "G", ht: "", cls: "" },
  { num: "4", name: "Antonio Tristani", pos: "G", ht: "", cls: "" },
  { num: "5", name: "Jaylen Lewis", pos: "G", ht: "", cls: "" },
  { num: "10", name: "TJ Esparra", pos: "G", ht: "", cls: "" },
  { num: "11", name: "Kaden Slade", pos: "F", ht: "", cls: "" },
  { num: "14", name: "Mikahi Allen", pos: "F", ht: "", cls: "" },
  { num: "15", name: "Luke Graham", pos: "G", ht: "", cls: "" },
  { num: "21", name: "Sebastian Kuras", pos: "F", ht: "", cls: "" },
  { num: "23", name: "Jamel Thomas Jr.", pos: "G", ht: "", cls: "" },
  { num: "25", name: "Kaison David", pos: "G", ht: "", cls: "" },
  { num: "34", name: "Dawid Leo", pos: "F", ht: "", cls: "" },
  { num: "", name: "A.J. Grieg", pos: "", ht: "", cls: "" },
  { num: "", name: "Dylan McCarthy", pos: "F", ht: "", cls: "" },
];

// Where the roster came from and when, shown under the table.
// Twelve names are on the MaxPreps list. A.J. Grieg is not: he is named in the radio preview.
export const rosterSource = "From the 2026-27 list on MaxPreps and Central Jersey Sports Radio's December 10 preview. The coach confirms it before launch.";

// EVERY PAST ROSTER (optional page, on when this list has anything in it)
// Pick a team, or search a name or a college across all of them.
//   season    "2018-19"
//   record    "23-1", finish "State champions", coach (all optional)
//   players   [{ name, num, pos, cls, ht, college }]: name is required, the rest only
//             when the source prints it. college is where the player went on to
//   staff     ["First Last, manager"] (optional)
// Spell names as the source spells them. Leave [] to switch the page off.
// PLACEHOLDER rows for a made up program. Replace all of them.

export const rosters = [
  {
    season: "2018-19", record: "23-1", finish: "Conference, district and state champions", coach: "Chris Sample",
    players: [
      { name: "Taylor Proxy", num: "10", pos: "G", cls: "Sr.", college: "Sample State" },
      { name: "Marlow Sample", num: "4", pos: "G", cls: "Jr." },
      { name: "Rowan Example", num: "12", pos: "F", cls: "Sr.", college: "Example College" },
      { name: "Shay Demo", num: "20", pos: "F", cls: "Sr." },
      { name: "Toby Mockup", num: "33", pos: "C", cls: "Jr.", college: "Mockup College" },
      { name: "Uma Standin", num: "2", pos: "G", cls: "So." },
      { name: "Vic Tryout", num: "15", pos: "G", cls: "Jr." },
      { name: "West Filler", num: "24", pos: "F", cls: "So." },
      { name: "Yael Proxy", num: "42", pos: "C", cls: "Sr." },
    ],
    staff: ["Sam Placeholder, assistant coach"],
  },
  {
    season: "1986-87", record: "22-3", finish: "Conference, district and state champions", coach: "Ray Example",
    players: [
      { name: "Morgan Tester", college: "Sample State" },
      { name: "Arden Sample", college: "Ipsum University" },
      { name: "Bryce Example" },
      { name: "Corey Demo" },
      { name: "Dana Mockup", college: "Example College" },
      { name: "Emery Standin" },
      { name: "Flynn Tryout" },
      { name: "Glenn Filler" },
    ],
    staff: [],
  },
];

// Where the rosters are from, in one sentence. "" to drop it.
export const rostersNote = "Placeholder: rosters as printed in the game programs. Names are spelled as printed.";

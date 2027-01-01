// WHO WORE IT (optional page, flags.pages.jerseys)
// Jersey numbers and the players who wore them, from rosters a source prints.
// Use it only when real numbers exist. Leave {} and the page is dropped from the menu.
//   "23": [{ name, years: "2017 to 2019", note (optional) }]
// retired: numbers the school has retired, with who they honor.
// jerseysIntro: the line under the title when the numbers cover only part of the history
// ("Numbers from this season and from the state finals rosters"). "" for the default.
// PLACEHOLDER rows for a made up program. Replace all of them.

export const jerseysIntro = "";

export const jerseys = {
  "1": [{ name: "Avery Sample", years: "2025 to today" }, { name: "Jamie Example", years: "2007 to 2009" }],
  "3": [{ name: "Casey Demo", years: "2026 to today" }, { name: "Riley Placeholder", years: "2023 to 2026" }],
  "10": [{ name: "Ellis Standin", years: "2025 to today" }, { name: "Taylor Proxy", years: "2016 to 2019" }, { name: "Blake Mockup", years: "1972 to 1974" }],
  "21": [{ name: "Indy Fixture", years: "2024 to today" }, { name: "Casey Fixture", years: "2000 to 2002" }],
  "23": [{ name: "Jules Blank", years: "2026 to today" }, { name: "Jordan Example", years: "2023 to 2026" }],
  "32": [{ name: "Lane Draft", years: "2026 to today" }, { name: "Alex Specimen", years: "1991 to 1993" }],
  "44": [{ name: "Morgan Tester", years: "1984 to 1987", note: "Program scoring leader" }],
};

export const retired = [
  { num: "44", name: "Morgan Tester", year: 2004 },
];

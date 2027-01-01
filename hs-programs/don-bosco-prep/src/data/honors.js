// HONORS
// One row per player per honor, each printed once. Quoted from the players' official college
// bios: Rutgers (Dylan Harper, Ron Harper Jr.), St. John's (Marcellus Earlington), Butler (Paul
// Jorgensen), Pittsburgh (Tyrell Biggs), Brown (Brady Loughlin). An honor whose year the bio does
// not give is left out here and named on the player's own entry instead. Recruiting rankings in
// those bios are left out on purpose.
//   year, name, honor (the kind), team (the pick as printed), by (who picked)

export const honors = [
  { year: 2025, name: "Brady Loughlin", honor: "All state", team: "New Jersey All-State Team", by: "Brown bio" },
  { year: 2025, name: "Brady Loughlin", honor: "All league", team: "First team", by: "Brown bio" },
  { year: 2025, name: "Brady Loughlin", honor: "All county", team: "Second team", by: "Brown bio" },
  { year: 2025, name: "Brady Loughlin", honor: "All tournament", team: "All-Bergen Jamboree Team", by: "Brown bio" },
  { year: 2024, name: "Dylan Harper", honor: "Player of the year", team: "MaxPreps National Player of the Year", by: "Rutgers bio" },
  { year: 2024, name: "Dylan Harper", honor: "Player of the year", team: "Morgan Wootten National Player of the Year", by: "Rutgers bio" },
  { year: 2024, name: "Dylan Harper", honor: "All American", team: "McDonald's All-American, Co-MVP of the game", by: "Rutgers" },
  { year: 2024, name: "Dylan Harper", honor: "All American", team: "MVP of the Jordan Brand Classic", by: "Rutgers bio" },
  { year: 2024, name: "Brady Loughlin", honor: "All league", team: "First team", by: "Brown bio" },
  { year: 2024, name: "Brady Loughlin", honor: "All county", team: "Second team", by: "Brown bio" },
  { year: 2023, name: "Brady Loughlin", honor: "All league", team: "First team", by: "Brown bio" },
  { year: 2023, name: "Brady Loughlin", honor: "All tournament", team: "All-Bergen Jamboree Team", by: "Brown bio" },
  { year: 2018, name: "Ron Harper Jr.", honor: "Player of the year", team: "North Jersey Player of the Year", by: "Varsity Aces and The Record" },
  { year: 2018, name: "Ron Harper Jr.", honor: "All state", team: "First team", by: "NJHoops.com" },
  { year: 2018, name: "Ron Harper Jr.", honor: "All state", team: "Second team", by: "NJ.com" },
  { year: 2018, name: "Ron Harper Jr.", honor: "All county", team: "First team, All-Bergen County", by: "Rutgers bio" },
  { year: 2017, name: "Marcellus Earlington", honor: "All state", team: "First team", by: "St. John's bio" },
  { year: 2014, name: "Paul Jorgensen", honor: "Player of the year", team: "North Jersey Player of the Year", by: "The Star-Ledger" },
  { year: 2014, name: "Paul Jorgensen", honor: "All state", team: "Second team", by: "The Star-Ledger" },
  { year: 2014, name: "Paul Jorgensen", honor: "All league", team: "First team, Big North United Division", by: "Butler bio" },
  { year: 2014, name: "Paul Jorgensen", honor: "All tournament", team: "Bergen County All-Jamboree Team", by: "Butler bio" },
  { year: 2013, name: "Paul Jorgensen", honor: "All county", team: "Third team, All-Bergen County", by: "Butler bio" },
  { year: 2005, name: "Tyrell Biggs", honor: "All state", team: "First team", by: "Associated Press" },
  { year: 2004, name: "Tyrell Biggs", honor: "All state", team: "Second team", by: "Associated Press" },
];

// false: the page prints no counts in big type. The list comes from six college bios, so "7 All state"
// would be a count of what was found, not of what the program has earned.
export const honorsCounts = false;

export const honorsNote = "Quoted from the players' official college bios at Rutgers, St. John's, Butler, Pittsburgh and Brown. The program publishes no honors list of its own, so this one is far from complete.";

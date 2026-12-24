// CHAMPIONSHIPS. Counted against the sources: the school history page, Ted Silary's
// champions list (three league titles through 2022), the Inquirer and Northeast Times
// (2025 and 2026). The first place finishes are counted from Ted Silary's standings:
// the 17 seasons Father Judge is listed first in the Catholic League Northern Division.
//   word: the small word under the year on a banner ("Champions" when left out)
export const levels = [
  { key: "state", label: "PIAA State Champions", short: "PIAA 6A", plural: "state championships", one: "state championship", chase: true },
  { key: "league", label: "Catholic League Champions", short: "PCL", plural: "Catholic League titles", one: "Catholic League title", chase: true },
  { key: "division", label: "Northern Division, First Place", short: "North", plural: "first place finishes in the Northern Division", one: "first place finish in the Northern Division", word: "First place" },
];

export const titles = [
  { year: 1958, season: "1957-58", level: "division", coach: "Charles \"Buddy\" Donnelly", note: "12-3 in the league" },
  { year: 1959, season: "1958-59", level: "division", coach: "Charles \"Buddy\" Donnelly", note: "12-3 in the league" },
  { year: 1960, season: "1959-60", level: "division", coach: "Charles \"Buddy\" Donnelly", note: "12-3 in the league" },
  { year: 1961, season: "1960-61", level: "division", coach: "Charles \"Buddy\" Donnelly", note: "14-1 in the league" },
  { year: 1966, season: "1965-66", level: "division", coach: "Charley Greenberg", note: "11-1 in the league" },
  { year: 1967, season: "1966-67", level: "division", coach: "Charley Greenberg", note: "13-1 in the league" },
  { year: 1968, season: "1967-68", level: "division", coach: "Charley Greenberg", note: "15-1 in the league" },
  { year: 1971, season: "1970-71", level: "division", coach: "Charley Greenberg", note: "13-3 in the league" },
  { year: 1973, season: "1972-73", level: "division", coach: "Charley Greenberg", note: "14-2 in the league" },
  { year: 1975, season: "1974-75", level: "league", coach: "Bill Fox", record: "20-10", opponent: "Roman Catholic", score: "48-46", site: "the Palestra" },
  { year: 1977, season: "1976-77", level: "league", coach: "Bill Fox", record: "18-16", opponent: "Archbishop Carroll", score: "56-53", site: "the Palestra" },
  { year: 1978, season: "1977-78", level: "division", coach: "Bill Fox", note: "16-0 in the league" },
  { year: 1979, season: "1978-79", level: "division", coach: "Bill Fox", note: "15-1 in the league" },
  { year: 1981, season: "1980-81", level: "division", coach: "Bill Fox", note: "14-2 in the league, tied at the top" },
  { year: 1983, season: "1982-83", level: "division", coach: "Bill Fox", note: "15-1 in the league" },
  { year: 1985, season: "1984-85", level: "division", coach: "Bill Fox", note: "13-3 in the league, tied at the top" },
  { year: 1994, season: "1993-94", level: "division", coach: "Bill Fox", record: "24-5", note: "12-2 in the league" },
  { year: 1995, season: "1994-95", level: "division", coach: "Bill Fox", record: "18-9", note: "12-2 in the league, tied at the top" },
  { year: 1998, season: "1997-98", level: "league", coach: "Bill Fox", record: "22-8", opponent: "Cardinal O'Hara", score: "62-48", site: "the Palestra" },
  { year: 2001, season: "2000-01", level: "division", coach: "Bill Fox", record: "21-5", note: "13-1 in the league" },
  { year: 2025, season: "2024-25", level: "league", coach: "Chris Roantree", opponent: "Roman Catholic", score: "41-34", site: "the Palestra, Feb. 23, 2025" },
  { year: 2025, season: "2024-25", level: "state", coach: "Chris Roantree", opponent: "Roman Catholic", score: "71-60", site: "Giant Center, Hershey, March 29, 2025" },
  { year: 2026, season: "2025-26", level: "league", coach: "Chris Roantree", record: "18-12", opponent: "Neumann-Goretti", score: "55-52", site: "the Palestra, Feb. 22, 2026" },
];

// Finals and deep runs that did not end with a banner.
export const deepRuns = [
  { year: 2026, what: "PIAA Class 6A semifinal", note: "Lost to Imhotep Charter 51-48 at Bensalem after wins over Spring-Ford, Central York (82-68 in two overtimes) and Plymouth Whitemarsh." },
  { year: 2026, what: "District 12 Class 6A final", note: "Imhotep Charter 61, Judge 59, at Archbishop Ryan." },
  { year: 2025, what: "District 12 Class 6A final", note: "Imhotep Charter 58, Judge 54. Judge won the rematch 69-58 in the state semifinals." },
  { year: 2024, what: "Catholic League semifinal", note: "Roman Catholic 65, Judge 57 at the Palestra." },
  { year: 1983, what: "Catholic League final", note: "Monsignor Bonner 73, Judge 53 at the Palestra. John Boyle scored 14." },
  { year: 1982, what: "Catholic League final", note: "Roman Catholic 47, Judge 41 in overtime. Paul McIntyre had 16 points and 10 rebounds." },
  { year: 1978, what: "Catholic League final", note: "Roman Catholic 61, Judge 49, after a 16-0 league regular season." },
  { year: 1977, what: "City Title game", note: "West Philadelphia 72, Judge 52, after the Catholic League title." },
  { year: 1975, what: "City Title game", note: "West Philadelphia 67, Judge 45, after the Catholic League title." },
  { year: 1973, what: "Catholic League final", note: "Roman Catholic 40, Judge 30. Jim Edwards had 10 points and 13 rebounds." },
  { year: 1968, what: "Catholic League final", note: "Cardinal O'Hara 53, Judge 52 in overtime. Tim Fehrle scored 17." },
  { year: 1966, what: "Catholic League final", note: "St. Thomas More 62, Judge 47. Gene Kelly scored 16." },
  { year: 1959, what: "Catholic League final", note: "West Catholic 59, Judge 58. John Andreoli scored 18 and John Monahan 16." },
  { year: 1958, what: "Catholic League final", note: "Bishop Neumann 67, Judge 59, in the program's third season. Dan McKendry had 20 points and 20 rebounds." },
];

// Pictures that belong to a title. Each one is tied to its title by what is in the picture
// (a score, a plaque, a banner, a medal), not by guesswork. Sources: the program's Instagram
// (@fjhoops) and the school's athletics site.
//   year + level match a row in titles above. whole: true never crops the picture.
export const titlePhotos = [
  { year: 2025, level: "state", src: "/photos/piaa-banner-2025.jpg", w: 484, h: 477, alt: "The red PIAA championships banner in the gym, with 2025 Basketball on it", caption: "The PIAA banner in the Fox Gym: 2025 Basketball" },
  { year: 2025, level: "state", src: "/photos/seniors-rings-2026.jpg", w: 1400, h: 1050, whole: true, alt: "Six seniors in caps and gowns hold out championship rings, state gold medals around their necks", caption: "Rings and state gold medals at graduation, June 2026" },
  { year: 2025, level: "state", src: "/photos/more/2025-trophy-table.jpg", w: 1080, h: 480, whole: true, alt: "The PIAA trophy, two cut nets, game balls and the Catholic League plaque on a table above five framed senior jerseys", caption: "The PIAA trophy, the nets and the league plaque at the banquet, May 2025" },
  { year: 2025, level: "state", src: "/photos/more/2025-champions-jacket.jpg", w: 1080, h: 814, whole: true, alt: "A navy jacket with a Columbia blue J, stitched 2025 PCL and State Champions", caption: "The jacket: 2025 PCL and State Champions" },
  { year: 2025, level: "state", src: "/photos/more/2025-team-banquet.jpg", w: 1080, h: 810, whole: true, alt: "The 2024-25 team stands together at its banquet", caption: "The 2024-25 team at its banquet" },
  { year: 2025, level: "state", src: "/photos/more/2025-graduation.jpg", w: 1080, h: 810, whole: true, alt: "Seven seniors in caps and gowns on graduation day, June 2025", caption: "Seven seniors graduate, June 5, 2025" },
  { year: 2025, level: "league", src: "/photos/palestra-scoreboard-2025.jpg", w: 300, h: 350, alt: "The Palestra scoreboard reads 34 to 41 with no time left in the fourth quarter", caption: "The Palestra scoreboard at the horn: Judge 41, Roman Catholic 34" },
  { year: 2025, level: "league", src: "/photos/palestra-net-2025.jpg", w: 281, h: 350, alt: "A Father Judge player on a ladder cuts down the net at the Palestra", caption: "Cutting the net at the Palestra" },
  { year: 2025, level: "league", src: "/photos/more/2025-seniors-jerseys.jpg", w: 1080, h: 660, whole: true, alt: "Six seniors stand behind their framed jerseys at the 2024-25 banquet", caption: "Six seniors and their framed jerseys" },
  { year: 2025, level: "league", src: "/photos/more/2025-jacket-back.jpg", w: 1080, h: 814, whole: true, alt: "The back of the jacket reads Father Judge Basketball around the Crusader helmet, beside boxes lettered Philadelphia Catholic League Champions", caption: "The back of the jacket, beside the champions boxes" },
  { year: 2026, level: "league", src: "/photos/trophies-2026.jpg", w: 1400, h: 693, alt: "The 2025-26 Philadelphia Catholic League championship plaque, a game ball in its net and the scoring record ball", caption: "The 2025-26 Catholic League plaque, the net and the scoring record ball", home: true },
  { year: 2026, level: "league", src: "/photos/more/2025-26-team-blue.jpg", w: 1080, h: 811, whole: true, alt: "The 2025-26 Father Judge varsity in Columbia blue, team photo", caption: "The 2025-26 Crusaders on media day" },
  { year: 2026, level: "league", src: "/photos/more/2026-team-staff.jpg", w: 1080, h: 810, whole: true, alt: "The 2025-26 team and coaches stand together at the banquet", caption: "Team and coaches at the banquet" },
  { year: 2026, level: "league", src: "/photos/more/2026-plaque-table.jpg", w: 1080, h: 715, whole: true, alt: "The Philadelphia Catholic League championship plaque for 2025-26 between two game balls on a Father Judge table", caption: "The 2025-26 plaque at the banquet, May 26, 2026" },
  { year: 2026, level: "league", src: "/photos/more/2026-seniors-jerseys.jpg", w: 1125, h: 843, whole: true, alt: "Eight seniors stand behind their framed jerseys at the 2025-26 banquet", caption: "Eight seniors and their framed jerseys" },
  { year: 2026, level: "league", src: "/photos/more/2026-team-banquet.jpg", w: 1125, h: 843, whole: true, alt: "The 2025-26 players at the banquet", caption: "The 2025-26 team" },
  { year: 2026, level: "league", src: "/photos/more/2026-banquet-room.jpg", w: 1080, h: 810, whole: true, alt: "Framed senior jerseys line the banquet room around the championship plaque", caption: "The banquet room" },
];
// The banners that hang in the gym, shown above the banner wall.
export const rafterPhoto = { src: "/photos/fox-gym-rafters.jpg", w: 1600, h: 329, alt: "Catholic League championship banners hang from the rafters of Bill Fox Jr. Gymnasium", caption: "The real ones: Catholic League banners over the Fox Gym floor" };

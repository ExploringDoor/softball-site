// PLAYER PAGES: what has been published about each current player.
// Westtown and MaxPreps publish no player stats, so the only real numbers are
// points printed in game stories and box scores by City of Basketball Love
// (cityofbasketballlove.com). Each line below is copied from one of those
// pages. A player with no entry here gets the bio, the team's results and the
// labelled sample panel. Never add an estimated number.
//   key: the player's name exactly as in roster.js
//   games: { date, season, opp, us, them, pts, note, src }

const ANC = "https://www.cityofbasketballlove.com/news_article/show/1352919";
const FSS = "https://www.cityofbasketballlove.com/news_article/show/1354056";
const FSL = "https://www.cityofbasketballlove.com/news_article/show/1355606";
const PC = "https://www.cityofbasketballlove.com/news_article/show/1371299";

export const playerSource = "City of Basketball Love game stories and box scores";
export const playerSourceThrough = "2026-12-05";

export const playerGames = {
  "AJ Stewart": [
    { date: "2026-02-13", season: "2025-26", opp: "Academy of the New Church", us: 64, them: 54, pts: 11, note: "Friends Schools League final", src: FSL },
    { date: "2026-01-23", season: "2025-26", opp: "Friends Select", us: 63, them: 39, pts: 11, src: FSS },
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 25, note: "Five three pointers", src: ANC },
  ],
  "Declan Ehigie": [
    { date: "2026-12-05", season: "2026-27", opp: "Penn Charter", us: 94, them: 62, pts: 29, note: "Game high", src: PC },
    { date: "2026-02-13", season: "2025-26", opp: "Academy of the New Church", us: 64, them: 54, pts: 6, note: "Friends Schools League final", src: FSL },
    { date: "2026-01-23", season: "2025-26", opp: "Friends Select", us: 63, them: 39, pts: 2, src: FSS },
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 2, src: ANC },
  ],
  "Wilson Udo": [
    { date: "2026-12-05", season: "2026-27", opp: "Penn Charter", us: 94, them: 62, pts: 15, src: PC },
    { date: "2026-02-13", season: "2025-26", opp: "Academy of the New Church", us: 64, them: 54, pts: 11, note: "Friends Schools League final", src: FSL },
    { date: "2026-01-23", season: "2025-26", opp: "Friends Select", us: 63, them: 39, pts: 7, src: FSS },
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 4, src: ANC },
  ],
  "Peace Brand": [
    { date: "2026-12-05", season: "2026-27", opp: "Penn Charter", us: 94, them: 62, pts: 17, src: PC },
    { date: "2026-02-13", season: "2025-26", opp: "Academy of the New Church", us: 64, them: 54, pts: 1, note: "Friends Schools League final", src: FSL },
    { date: "2026-01-23", season: "2025-26", opp: "Friends Select", us: 63, them: 39, pts: 3, src: FSS },
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 2, src: ANC },
  ],
  "Victor Lagerkvist": [
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 6, src: ANC },
  ],
  "Chike Oli": [
    { date: "2026-01-06", season: "2025-26", opp: "Academy of the New Church", us: 69, them: 54, pts: 2, note: "Listed in the box score as Chibuikem Oli", src: ANC },
  ],
  "Tucker Grace": [
    { date: "2026-01-23", season: "2025-26", opp: "Friends Select", us: 63, them: 39, pts: 2, src: FSS },
  ],
};

// Honors already in the record book for current players. None yet: no current
// player appears on an all league list that has been found (the 2025 and 2026
// lists are not online).
export const playerHonors = {};

// A proven photo per player. Proof used: the school's own game photo shows the
// jersey number, and the team's own "Roster, Summer '25" post (June 17, 2025)
// prints that number beside the name. Only photos from the 2025-26 season are
// matched this way, and only where the number is plain to read. Everyone else
// stays initials: the school publishes no numbers for 2026-27.
export const playerPhotos = {
  "AJ Stewart": "/photos/players/aj-stewart.jpg",
  "Declan Ehigie": "/photos/players/declan-ehigie.jpg",
};

// The full picture each portrait was cut from, shown whole on the player page.
export const playerShots = {
  "AJ Stewart": { src: "/photos/compass-2025/125.jpg", w: 640, h: 800, alt: "AJ Stewart, No. 0, spreads his arms on defense", caption: "No. 0 vs Compass Basketball Academy, Dec. 13, 2025. Photo: Westtown School" },
  "Declan Ehigie": { src: "/photos/title-2026/019.jpg", w: 640, h: 800, alt: "Declan Ehigie, No. 3, drives past a defender in the league final", caption: "No. 3 in the Friends Schools League final, Feb. 13, 2026. Photo: Westtown School" },
};

// The made up stat sheet shown on a player page when nothing is published.
// It uses a name from statsDemo.js, never the real player's.
export const samplePlayer = {
  name: "Casey Demo", num: "5", games: 12,
  season: [["PTS", "11.8"], ["REB", "4.6"], ["AST", "3.1"], ["STL", "1.7"], ["MIN", "24.5"]],
  shooting: [["Field goals", "52 of 108", "48.1%"], ["Three pointers", "17 of 46", "37.0%"], ["Free throws", "21 of 27", "77.8%"]],
  lastFive: [
    { opp: "Demo Valley", res: "W 68-55", pts: 14, reb: 5, ast: 4, pm: "+11" },
    { opp: "Example Prep", res: "W 71-60", pts: 9, reb: 6, ast: 2, pm: "+6" },
    { opp: "Practice Tech", res: "L 58-61", pts: 16, reb: 3, ast: 3, pm: "-2" },
    { opp: "Mockup Ridge", res: "W 77-49", pts: 8, reb: 4, ast: 5, pm: "+19" },
    { opp: "Standin East", res: "W 63-57", pts: 12, reb: 5, ast: 2, pm: "+8" },
  ],
  hustle: [["Deflections", "31"], ["Charges taken", "4"], ["Floor burns", "12"], ["Hustle points a game", "7.3"], ["Plus/minus, season", "+74"]],
};

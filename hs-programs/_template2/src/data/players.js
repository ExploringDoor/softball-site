// PLAYER PAGES: everything published about this season's players beyond the roster line.
// One record per current player who has something to show: several rows of one player in the
// research (one per season) become one record with several lines in seasons. Number, name, class,
// position and height come from roster.js and are never typed here. A player with
// no record still gets a finished page, so leave out anyone nothing is published for.
//
//   name       exactly as in roster.js (this is the join)
//   slug       the page address, first-last. Only needed when roster.js gives that player a slug
//   photo      "/photos/players/first-last.jpg", a portrait about 480 x 600, or "". Named proof only
//   photoPos   object-position of that photo, only when the default (near the top) cuts a head
//   photoNote  where the photo is from. A Wikimedia Commons photo also needs a row in moreCredits (photos.js)
//   shots      more photos of the player: [{ src, w, h, alt, caption, pos }]
//              (anything in albums.js, titles.js or photos.js whose who list names the player shows too)
//   honors     ["All conference first team, 2025-26"]: word for word from a source. Leave it out
//              and the page lists the player's own rows from honors.js
//   notes      short factual sentences, each from a source
//   seasons    one line per varsity season, newest first. Leave out any number the source does not print:
//                season "2026-27", team (only when it was another school or level), gp,
//                ppg, rpg, apg, spg, bpg     per game numbers
//                pts, reb, ast, stl, blk     season totals (career points need pts for every season)
//                fg, three, ft               shooting as printed: "48%"
//                source                      who printed the line
//   log        box score lines, any order:
//                date "2026-12-04", opp, site "H" / "A" / "N", res "W 68-52", pts, reb, ast, stl, blk,
//                three (threes made), note, src (who printed it, when it differs from source)
//   logTitle   the heading over the log when the lines are not box scores: "From the game stories".
//              Leave it out for box scores
//   source     one sentence naming the source of the log and this season's line
//   through    the last game counted: "2026-12-22". Required with a line for this season: career
//              points and a milestone bar that include this season show only with this date
// A line of nothing but zeros, and a log of one scoreless game, show nothing. A "best game"
// needs four games with that number and a value of three or more.
//
// Nothing here is estimated. A number the source did not print is left out, and
// the page says so instead of showing a blank that reads as a zero.
// PLACEHOLDER numbers for made up players. Replace all of them.

export const players = [
  {
    name: "Blake Example",
    photo: "/photos/placeholder-face-1.svg",
    photoNote: "Media day, November 2026.",
    shots: [
      { src: "/photos/placeholder-action-1.svg", w: 1200, h: 800, alt: "Blake Example brings the ball up the floor", caption: "At Ipsum Catholic, December 2026", pos: "50% 20%" },
      { src: "/photos/placeholder-action-2.svg", w: 900, h: 1200, alt: "Blake Example at the free throw line", caption: "Overtime free throws, December 2026", pos: "50% 20%" },
    ],
    honors: ["All conference first team, 2025-26", "Holiday Classic all tournament team, 2025", "Conference and district champion, 2026"],
    notes: ["A third year starter in the backcourt. Placeholder sentence: say only what a source says."],
    seasons: [
      { season: "2026-27", gp: 6, ppg: 20.7, rpg: 4.0, apg: 5.0, spg: 1.7, pts: 124, reb: 24, ast: 30, stl: 10, fg: "48%", three: "39%", ft: "84%", source: "Placeholder: state stats service, entered by the program." },
      { season: "2025-26", gp: 29, ppg: 15.2, rpg: 3.8, apg: 4.1, spg: 1.9, pts: 441, reb: 110, ast: 119, stl: 55, fg: "46%", three: "37%", ft: "81%", source: "Placeholder: state stats service, entered by the program." },
      { season: "2024-25", gp: 28, ppg: 8.6, rpg: 2.4, apg: 2.9, pts: 241, reb: 67, ast: 81, source: "Placeholder: state stats service, entered by the program." },
    ],
    log: [
      { date: "2026-12-22", opp: "Ipsum Catholic", site: "A", res: "W 59-51 (OT)", pts: 24, reb: 6, ast: 3, stl: 2, three: 3, note: "Scored eight in overtime" },
      { date: "2026-12-18", opp: "Lorem Ridge", site: "H", res: "W 66-58", pts: 16, reb: 4, ast: 5, stl: 0, three: 1 },
      { date: "2026-12-15", opp: "Demo Academy", site: "A", res: "W 72-49", pts: 19, reb: 2, ast: 7, stl: 2, three: 2 },
      { date: "2026-12-11", opp: "Placeholder Prep", site: "H", res: "L 57-60", pts: 25, reb: 5, ast: 4, stl: 3, three: 4 },
      { date: "2026-12-08", opp: "Sample Valley", site: "A", res: "W 61-55", pts: 18, reb: 3, ast: 5, stl: 1, three: 2 },
      { date: "2026-12-04", opp: "Example Central", site: "H", res: "W 68-52", pts: 22, reb: 4, ast: 6, stl: 2, three: 3 },
    ],
    source: "Placeholder: season line and box scores from the state stats service.",
    through: "2026-12-22",
  },
  {
    name: "Indy Fixture",
    photo: "/photos/placeholder-face-2.svg",
    photoNote: "Media day, November 2026.",
    shots: [],
    notes: [],
    seasons: [
      { season: "2026-27", gp: 6, ppg: 13.0, rpg: 10.5, bpg: 2.5, pts: 78, reb: 63, blk: 15, fg: "57%", ft: "66%", source: "Placeholder: state stats service, entered by the program." },
      { season: "2025-26", team: "Sample Valley", ppg: 9.4, rpg: 8.8, source: "Placeholder: Sampleville Gazette season preview." },
    ],
    log: [
      { date: "2026-12-22", opp: "Ipsum Catholic", site: "A", res: "W 59-51 (OT)", pts: 11, reb: 13, blk: 3 },
      { date: "2026-12-18", opp: "Lorem Ridge", site: "H", res: "W 66-58", pts: 15, reb: 10, blk: 2 },
      { date: "2026-12-15", opp: "Demo Academy", site: "A", res: "W 72-49", pts: 17, blk: 4, note: "Rebounds not printed", src: "Sampleville Gazette" },
      { date: "2026-12-11", opp: "Placeholder Prep", site: "H", res: "L 57-60", pts: 9, reb: 12, blk: 1 },
      { date: "2026-12-08", opp: "Sample Valley", site: "A", res: "W 61-55", pts: 12, reb: 9, blk: 2 },
      { date: "2026-12-04", opp: "Example Central", site: "H", res: "W 68-52", pts: 14, reb: 11, blk: 3 },
    ],
    source: "Placeholder: season line and box scores from the state stats service.",
    through: "2026-12-22",
  },
  {
    name: "Avery Sample",
    photo: "",
    honors: [],
    notes: ["In a first season as the starting point guard. Placeholder sentence: say only what a source says."],
    seasons: [
      { season: "2026-27", gp: 6, ppg: 8.5, apg: 5.8, spg: 2.2, source: "Placeholder: state stats service, entered by the program." },
    ],
    log: [],
    source: "Placeholder: season line from the state stats service.",
    through: "2026-12-22",
  },
  {
    name: "Finley Tryout",
    photo: "/photos/placeholder-face-3.svg",
    photoNote: "Media day, November 2026.",
    honors: ["Team captain, 2026-27"],
    notes: [],
    seasons: [],
    log: [],
  },
];

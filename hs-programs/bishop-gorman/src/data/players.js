// PLAYER PAGES (2026-27 roster). One page per player at /player/first-last.
// Every number here was published for that player by the source named beside it.
// Nothing is estimated. A player with no published numbers gets a real bio, the
// team's results, and a clearly labelled sample panel under a made up name.
//
// Sources opened Dec 24, 2026:
//   Las Vegas Sun game stories (Dec 22, 2026; Jan 11, 2026; Feb 22, 2025; Feb 23, 2024)
//   and preseason top 10 stories (Nov 27, 2026; Nov 28, 2025).
//   MaxPreps athlete and team stats pages. Bishop Gorman does not enter player stats
//   on MaxPreps ("Player Stats Not Entered") and the Review-Journal box score feed
//   carries scores only, so no season averages exist for this team.
//   Photos: the team's own Instagram, @gormanhoops. Headshots are cut from the team's
//   named summer roster graphic (June 2025), where each face sits over the player's name.
//   Eight more headshots are cut from the school's official 2026-27 team photo (the men's
//   basketball page on bishopgorman.org), matched by the jersey number each player wears
//   in it: 3, 5, 10, 14, 20, 21, 23, 30. One player in that photo has his number hidden,
//   so Uzo Nwapa (No. 2) is not matched.
//   Ty Johnson's action photos are the four slides of the team's own post about him
//   ("2027 @keepuptyty @gormanhoops", Feb 23, 2025); he wore No. 3 that season.
//
// keys: photo, photoNote, action [{src, alt, caption, w, h, pos}], honors [], notes [],
//       lines [{date, opp, res, pts, reb, fg, tp, note}], linesSource,
//       prior [{season, team, gp, ppg, rpg, apg, spg, bpg, pts, reb, fg, ft}], priorSource,
//       log [{date, opp, res, pts}], logTitle, logSource

export const playersAsOf = "2026-12-24";

export const playerInfo = {
  "ty-johnson": {
    photo: "/photos/players/ty-johnson.jpg",
    photoNote: "Headshot from the team's summer roster graphic, June 2025.",
    action: [
      { src: "/photos/2025-state-johnson-dunk.jpg", w: 1000, h: 1000, pos: "60% 25%", alt: "Ty Johnson, in the white No. 3 he wore as a sophomore, dunks at Cox Pavilion", caption: "At Cox Pavilion in the 2025 state tournament, wearing No. 3" },
      { src: "/photos/2025-02-johnson-break.jpg", w: 1000, h: 1000, pos: "50% 25%", alt: "Ty Johnson in the white No. 3 uniform runs the floor, in black and white", caption: "On the break, February 2025" },
      { src: "/photos/2025-02-warmups.jpg", w: 1000, h: 1000, pos: "50% 20%", alt: "Ty Johnson in a warmup shirt and headphones before a game", caption: "Warmups, February 2025" },
      { src: "/photos/2025-state-medals.jpg", w: 800, h: 1000, pos: "50% 30%", alt: "Five Gorman players with their medals and the 2025 state championship plaque", caption: "State champions, 2025. From the team's post about Ty" },
    ],
    honors: [
      "Most valuable player, Tarkanian Classic, December 2026",
      "Most valuable player, Big City Showdown, January 2026",
      "Nevada 5A Defensive Player of the Year, 2024-25",
      "State champion, 2024 and 2025",
    ],
    notes: [
      "A four year varsity guard. As a freshman he played eight minutes in the second half of the 2024 state semifinal, and as a sophomore he helped hold down Mojave's top guard in the 2025 final (Las Vegas Sun).",
      "Averaged 8 points and 2 steals a game in 2024-25 (Las Vegas Sun, November 2025).",
      "Hit the shot that beat Centennial of Corona, California, 63-61 in the Tarkanian Classic semifinal on December 21, 2026.",
    ],
    lines: [
      { date: "2026-12-22", opp: "vs Bishop O'Connell (Va.)", res: "W 59-54", pts: 18, fg: "7-11", note: "Tarkanian Classic final. Tournament MVP." },
      { date: "2026-01-10", opp: "at Coronado", res: "W 62-58", pts: 21, note: "Big City Showdown. Game MVP." },
    ],
    linesSource: "Source: Las Vegas Sun game stories, through December 22, 2026. Only the games a story printed numbers for are listed.",
  },
  "canon-mullen": {
    photo: "/photos/players/canon-mullen.jpg",
    photoNote: "Headshot from the team's summer roster graphic, June 2025.",
    honors: [],
    notes: [
      "In his second season at Gorman. Made 8 of 9 shots, six of them three pointers, in the Tarkanian Classic final.",
      "Named with Ty Johnson and Uzo Nwapa as the leaders of this team in the Las Vegas Sun's preseason top 10.",
    ],
    lines: [
      { date: "2026-12-22", opp: "vs Bishop O'Connell (Va.)", res: "W 59-54", pts: 22, reb: 6, fg: "8-9", tp: 6, note: "Tarkanian Classic final. Game high." },
    ],
    linesSource: "Source: Las Vegas Sun, December 22, 2026. Only the games a story printed numbers for are listed.",
  },
  "uzo-nwapa": {
    honors: [
      "Class 2A Player of the Year, 2025-26, at The Meadows School",
      "Class 2A state champion, 2026, with The Meadows School",
    ],
    notes: [
      "A 6-4 combo guard in his first season at Gorman after three varsity seasons at The Meadows School in Las Vegas (Las Vegas Sun and MaxPreps).",
      "Listed as a team captain on MaxPreps.",
    ],
    prior: [
      { season: "2025-26", team: "The Meadows School", gp: 28, ppg: 22.1, rpg: 5.4, apg: 0.7, spg: 1.2, bpg: 0.6, pts: 618, reb: 151, fg: "55%", ft: "62%" },
      { season: "2024-25", team: "The Meadows School", gp: 27, ppg: 17.4, rpg: 7.6, apg: 1.1, spg: 1.3, bpg: 1.1, pts: 471, reb: 205, fg: "57%", ft: "73%" },
      { season: "2023-24", team: "The Meadows School", gp: 17, ppg: 5.4, rpg: 2.7, apg: 0.4, spg: 0.5, bpg: 0.3 },
    ],
    priorSource: "Source: MaxPreps career and team stats pages for The Meadows School, entered by that school's coach, opened December 24, 2026.",
    logTitle: "Last six games of 2025-26, The Meadows School",
    log: [
      { date: "2026-02-21", opp: "Fernley", res: "W 59-52", pts: 18 },
      { date: "2026-02-20", opp: "Spring Creek", res: "W 41-37", pts: 16 },
      { date: "2026-02-14", opp: "Virgin Valley", res: "W 73-43", pts: 20 },
      { date: "2026-02-13", opp: "Pahrump Valley", res: "W 69-29", pts: 22 },
      { date: "2026-02-06", opp: "GV Christian", res: "W 61-37", pts: 33 },
      { date: "2026-02-04", opp: "Pahrump Valley", res: "W 71-27", pts: 13 },
    ],
    logSource: "Source: MaxPreps athlete page, opened December 24, 2026. Points are the only number printed for every game.",
  },
  "braylon-williams": {
    photo: "/photos/players/braylon-williams.jpg",
    photoNote: "Headshot from the team's summer roster graphic, June 2025.",
    honors: [],
    notes: [
      "Named in the starting five in the Las Vegas Sun's preseason top 10, November 2026.",
      "His block started the fast break dunk that stretched the lead in the Tarkanian Classic final.",
    ],
  },
  "maison-phillips": {
    photo: "/photos/players/maison-phillips.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: ["Named in the starting five in the Las Vegas Sun's preseason top 10, November 2026."],
  },
  "penn-staker-brooks": {
    photo: "/photos/players/penn-staker-brooks.jpg",
    photoNote: "Headshot from the team's summer roster graphic, June 2025.",
    honors: [],
    notes: ["Listed as a team captain on MaxPreps."],
  },
  "elijah-booker": {
    photo: "/photos/players/elijah-booker.jpg",
    photoNote: "Headshot from the team's summer roster graphic, June 2025.",
    honors: [],
    notes: ["Came up through the program: junior varsity in 2024-25, then the varsity roster (MaxPreps)."],
  },
  "daelen-gries": {
    photo: "/photos/players/daelen-gries.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: ["Came up through the program: the freshman team in 2023-24 and junior varsity in 2024-25 (MaxPreps)."],
  },
  "santino-randleman": {
    photo: "/photos/players/santino-randleman.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
  "kortell-price": {
    photo: "/photos/players/kortell-price.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
  "logan-kish": {
    photo: "/photos/players/logan-kish.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
  "ashtyn-lazosky": {
    photo: "/photos/players/ashtyn-lazosky.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
  "aaron-marmanillo": {
    photo: "/photos/players/aaron-marmanillo.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
  "kane-ellis": {
    photo: "/photos/players/kane-ellis.jpg",
    photoNote: "From the 2026-27 team photo. Photo: Bishop Gorman High School.",
    honors: [],
    notes: [],
  },
};

// Team highs from the numbers a newspaper has printed this season. Shown on the roster page.
export const publishedHighs = [
  { name: "Canon Mullen", what: "22 points, 6 rebounds, six threes", when: "2026-12-22", opp: "Bishop O'Connell (Va.)" },
  { name: "Ty Johnson", what: "18 points on 7 of 11 shooting", when: "2026-12-22", opp: "Bishop O'Connell (Va.)" },
];
export const publishedHighsSource = "Source: Las Vegas Sun, December 22, 2026. The school and MaxPreps do not post player stats for this team, so these are the only numbers in print so far.";

// PLAYER PAGES for the 2026-27 roster (/player/first-last).
// Real numbers only. No season stats have been published for this team: MaxPreps shows
// "Player Stats Not Entered" for 2026-27 and for 2025-26 (checked Dec. 24, 2026). What does
// exist is a handful of box scores printed in game stories, so each player's log lists only
// the games where his line was printed, with the source. Nothing here is estimated.
//   photo   only where the player is proven (see proof). gallery: more media day shots of him.
//   log     published box score lines: date, opp, res, pts and, where printed, reb, blk, stl, note
//   src     where that line was printed

const COBL = "City of Basketball Love box score";
export const players = [
  { slug: "jeremiah-adedeji", name: "Jeremiah Adedeji", cls: "Sr.", pos: "F", ht: "6-9",
    photo: "/photos/players/jeremiah-adedeji.jpg", gallery: ["/photos/md/md-4931.jpg", "/photos/md/md-4934.jpg"],
    proof: "Named in a commitment graphic; same player wears No. 2 in the school's 2026-27 media day gallery.",
    bio: ["A returning starter and one of three seniors headed to Division I. He stepped into the rotation in 2025-26 and scored a game high 22 against Bonner-Prendergast.", "City of Basketball Love's preview has him at the center of the tallest front line the Crusaders have had."],
    honors: ["Committed to Saint Joseph's", "Catholic League champion, 2026", "Returning starter"],
    log: [
      { date: "2026-02-18", opp: "Archbishop Wood", res: "W 52-46", pts: 7, reb: 7, blk: 3, note: "Catholic League semifinal, the Palestra", src: "CatholicPhilly.com" },
      { date: "2026-01-19", opp: "Cardinal O'Hara", res: "W 71-36", pts: 6, src: COBL },
      { date: "2026-01-16", opp: "Roman Catholic", res: "W 69-68", pts: 16, src: COBL },
      { date: "2026-01-09", opp: "Bonner-Prendergast", res: "L 63-64", pts: 22, note: "Game high", src: "City of Basketball Love, Jan. 19, 2026" },
    ] },
  { slug: "jamal-hamidu", name: "Jamal Hamidu", cls: "Sr.", pos: "C", ht: "7-1",
    photo: "/photos/players/jamal-hamidu.jpg", gallery: ["/photos/md/md-5104.jpg", "/photos/md/md-5105.jpg", "/photos/md/md-4922.jpg"],
    proof: "Named in his commitment graphic; same player wears No. 10 in the school's 2026-27 media day gallery.",
    bio: ["The 7-1 center committed to Lafayette in the fall. He played sparingly in 2025-26 and moves into a much bigger role as a senior."],
    honors: ["Committed to Lafayette", "Catholic League champion, 2026"],
    log: [] },
  { slug: "nazir-tyler", name: "Nazir Tyler", cls: "Sr.", pos: "G", ht: "6-3",
    photo: "/photos/players/nazir-tyler.jpg", gallery: ["/photos/media-day-01.jpg", "/photos/media-day-02.jpg", "/photos/md/md-5017.jpg", "/photos/md/md-5133.jpg", "/photos/md/md-4852.jpg"],
    proof: "Named on the program's own graphic in the No. 3 uniform; No. 3 in the school's 2026-27 media day gallery.",
    bio: ["A returning starter who has played varsity since his freshman year, when he scored 16 in a win over Roman Catholic. He was part of both Catholic League title teams and the 2025 state champions, and scored 10 in the 2026 final.", "Headed to Holy Cross."],
    honors: ["Committed to Holy Cross", "PIAA Class 6A state champion, 2025", "Catholic League champion, 2025 and 2026", "Returning starter"],
    log: [
      { date: "2026-02-22", opp: "Neumann-Goretti", res: "W 55-52", pts: 10, note: "Catholic League final, the Palestra", src: "Archdiocese of Philadelphia League and Northeast Times (the Inquirer printed 12)" },
      { date: "2026-02-18", opp: "Archbishop Wood", res: "W 52-46", pts: 3, reb: 2, blk: 2, note: "Catholic League semifinal, the Palestra", src: "CatholicPhilly.com" },
      { date: "2026-01-19", opp: "Cardinal O'Hara", res: "W 71-36", pts: 16, src: COBL },
      { date: "2026-01-16", opp: "Roman Catholic", res: "W 69-68", pts: 2, src: COBL },
      { date: "2024-01-22", opp: "Roman Catholic", res: "W 76-62", pts: 16, note: "As a freshman", src: COBL },
    ] },
  { slug: "rahkiy-mason", name: "Rahkiy Mason", cls: "Sr.", pos: "G", ht: "5-11",
    photo: "/photos/players/rahkiy-mason.jpg", gallery: ["/photos/media-day-06.jpg", "/photos/md/md-5061.jpg", "/photos/md/md-4842.jpg"],
    proof: "Named on the program's own graphic in the No. 11 uniform, and No. 11 on the program's own roster graphic (June 2026); No. 11 in the school's 2026-27 media day gallery.",
    bio: ["A senior guard the preview expects to play a major role at the point."],
    honors: ["Catholic League champion, 2026"],
    log: [
      { date: "2026-01-19", opp: "Cardinal O'Hara", res: "W 71-36", pts: 4, src: COBL },
    ] },
  { slug: "brian-koski", name: "Brian Koski", cls: "Sr.", pos: "G", ht: "6-3", photo: "", gallery: [], proof: "",
    bio: ["A senior guard listed in the season preview among the Crusaders' depth."], honors: [], log: [] },
  { slug: "rezon-harris-jr", name: "Rezon Harris Jr.", cls: "Jr.", pos: "W", ht: "6-8",
    photo: "/photos/players/rezon-harris-jr.jpg", gallery: ["/photos/md/md-5099.jpg", "/photos/md/md-4924.jpg"],
    proof: "No. 1 on the program's own roster graphic (June 2026); No. 1 in the school's 2026-27 media day gallery.",
    bio: ["A 6-8 junior wing moving into the starting lineup after coming off the bench in 2025-26."],
    honors: ["Catholic League champion, 2026"],
    log: [
      { date: "2026-01-19", opp: "Cardinal O'Hara", res: "W 71-36", pts: 2, src: COBL },
    ] },
  { slug: "khory-copeland", name: "Khory Copeland", cls: "So.", pos: "G", ht: "6-2",
    photo: "/photos/players/khory-copeland.jpg", gallery: ["/photos/media-day-05.jpg", "/photos/media-day-08.jpg", "/photos/md/md-5108.jpg", "/photos/md/md-4903.jpg"],
    proof: "No. 0 on the program's own roster graphic (June 2026) and on the MaxPreps roster; No. 0 in the school's 2026-27 media day gallery.",
    bio: ["Played in the Catholic League semifinal at the Palestra as a freshman. He threw the pass on the three that made Derrick Morton-Rivera the school's all time leading scorer. Now a starter."],
    honors: ["Catholic League champion, 2026"],
    log: [
      { date: "2026-02-18", opp: "Archbishop Wood", res: "W 52-46", pts: 5, reb: 1, stl: 2, note: "Catholic League semifinal, the Palestra", src: "CatholicPhilly.com" },
      { date: "2026-01-19", opp: "Cardinal O'Hara", res: "W 71-36", pts: 4, src: COBL },
      { date: "2026-01-16", opp: "Roman Catholic", res: "W 69-68", pts: 2, src: COBL },
    ] },
  { slug: "uri-stanley", name: "Uri Stanley", cls: "So.", pos: "W", ht: "6-5",
    photo: "/photos/players/uri-stanley.jpg", gallery: ["/photos/media-day-07.jpg", "/photos/media-day-04.jpg", "/photos/md/md-5124.jpg", "/photos/md/md-5171.jpg", "/photos/md/md-4883.jpg"],
    proof: "No. 13 on the program's own roster graphic (June 2026) and on the MaxPreps roster; No. 13 in the school's 2026-27 media day gallery.",
    bio: ["A 6-5 sophomore wing the season preview lists among the support off the bench."], honors: [], log: [] },
  { slug: "evan-pacetti", name: "Evan Pacetti", cls: "So.", pos: "G", ht: "6-4",
    photo: "", gallery: [], proof: "",
    bio: ["A 6-4 sophomore guard the season preview lists among the support off the bench."], honors: [], log: [] },
  { slug: "tyce-harbin", name: "Tyce Harbin", cls: "Fr.", pos: "G", ht: "6-3", photo: "", gallery: [], proof: "",
    bio: ["A 6-3 freshman guard the preview expects to support the point."], honors: [], log: [] },
  { slug: "dylan-meade", name: "Dylan Meade", cls: "Fr.", pos: "G", ht: "6-3",
    photo: "/photos/players/dylan-meade.jpg", gallery: ["/photos/md/md-5051.jpg", "/photos/md/md-4808.jpg"],
    proof: "No. 4 on the program's own roster graphic (June 2026), which lists him as Deuce Meade; No. 4 in the school's 2026-27 media day gallery.",
    bio: ["A 6-3 freshman guard."], honors: [], log: [] },
];

export const playerBySlug = (slug) => players.find((p) => p.slug === slug) || null;
export const slugOf = (name) => { const p = players.find((x) => x.name === name); return p ? p.slug : ""; };

export const statsNote = "No season stats have been published for the Crusaders: MaxPreps shows no player stats for 2026-27 or 2025-26. The lines above are the box scores printed in game stories. Checked Dec. 24, 2026.";

// The one made up sheet, shown on every player page under a Sample label and a made up name.
export const samplePlayer = {
  name: "Avery Sample", num: "1",
  season: [["Games", "9"], ["Points", "13.4"], ["Rebounds", "5.1"], ["Assists", "3.2"], ["Steals", "1.6"], ["Minutes", "26.0"]],
  shooting: [["Field goals", "44 of 97", "45.4%"], ["Threes", "13 of 38", "34.2%"], ["Free throws", "20 of 26", "76.9%"]],
  hustle: [["Deflections", "21"], ["Charges taken", "3"], ["Floor burns", "9"], ["Box outs", "34"], ["Plus minus", "+47"]],
  last5: [["Sample Central", "W", 17, 6, 4, "+11"], ["Demo Valley", "L", 9, 4, 2, "-6"], ["Example Prep", "W", 15, 7, 5, "+14"], ["Mockville Tech", "W", 12, 3, 3, "+8"], ["Standin East", "W", 21, 5, 2, "+12"]],
};

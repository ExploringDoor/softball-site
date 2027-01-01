// PLAYER PAGES: what a source has printed about this season's players. Nobody publishes season statistics for this team:
// MaxPreps has the points of one game this season (December 12, the seven lines add up to Mitty's 59) and none for 2025-26.
// So a player has single games with their dates, and two players have nothing but the number tile and their honors.
// MaxPreps' "PPG" is that one game and is not an average: it is not used. The only averages are the two Cal-Hi Sports printed
// for Maliya Hunter. honors and notes are from the school, Cal-Hi Sports and the league. State finals are left out of the logs.

const mp = "MaxPreps", school = "School news", si = "High School On SI", chron = "San Francisco Chronicle", cal = "Cal-Hi Sports";
const SOURCE = "Single games as the school, MaxPreps, High School On SI, Cal-Hi Sports and the San Francisco Chronicle printed them. Not every game.";
const WINDWARD = { date: "2026-12-12", opp: "Windward", res: "W 59-47", src: mp };
const MCNAMARA = { date: "2026-12-21", opp: "Bishop McNamara", site: "N", res: "L 62-67 (3OT)", src: chron };

export const players = [
  {
    name: "Maliya Hunter",
    photo: "/photos/players/maliya-hunter-usa.jpg", photoPos: "50% 50%",
    photoNote: "The school's graphic for the USA U17 team, May 2026.",
    shots: [
      { src: "/photos/players/maliya-hunter-ccs-2025.jpg", w: 500, h: 500, alt: "Maliya Hunter with a ball on her hip in front of the gym wall, on a school graphic that reads Cal-Hi Sports CCS Player of the Year", caption: "Section player of the year as a freshman, March 2025. School graphic" },
    ],
    honors: [
      "USA Women's U17 National Team, 2026 FIBA U17 World Cup",
      "WCAL player of the year, 2025",
      "Section player of the year, 2025, Cal-Hi Sports",
      "Cal-Hi Sports Elite All-State first team, 2025 and 2026",
      "All-WCAL first team, 2025 and 2026",
      "Bay Area News Group first team, 2026",
      "All tournament, La Jolla Country Day Sweet 16 and Nike Tournament of Champions, December 2026",
    ],
    seasons: [
      { season: "2025-26", ppg: 13.7, rpg: 6.5, source: "Averages as Cal-Hi Sports printed them on May 16, 2026, with 31 three pointers in 2025-26" },
      { season: "2024-25", ppg: 10.5, rpg: 5.9, source: "Averages as Cal-Hi Sports printed them on May 16, 2026, with 31 three pointers in 2025-26" },
    ],
    log: [
      { ...MCNAMARA, pts: 18 },
      { ...WINDWARD, pts: 21 },
      { date: "2026-02-27", opp: "Archbishop Riordan", site: "N", res: "W 90-31", pts: 14, note: "Section final", src: school },
      { date: "2026-01-10", opp: "Ontario Christian", site: "N", res: "L 87-96 (2OT)", pts: 13, src: si },
      { date: "2025-12-22", opp: "Bullis", site: "N", res: "W 58-46", pts: 29, note: "Nike Tournament of Champions", src: cal },
      { date: "2025-12-06", opp: "Rancho Christian", site: "N", res: "W 76-46", pts: 34, reb: 10, src: cal },
      { date: "2025-03-11", opp: "Clovis West", site: "H", res: "W 64-60", pts: 15, reb: 6, note: "NorCal final", src: school },
      { date: "2025-02-07", opp: "St. Ignatius", site: "A", res: "W 63-37", pts: 14, reb: 10, note: "The 100th league win in a row", src: school },
    ],
    logTitle: "From the game stories", source: SOURCE, through: "2026-12-21",
  },
  {
    name: "Ze'Ni Patterson",
    photo: "", shots: [
      { src: "/photos/players/zeni-patterson-layup.jpg", w: 500, h: 500, alt: "Ze'Ni Patterson in number 22 goes up for a layup, on a school graphic with her name", caption: "Bay Area News Group athlete of the week nominee, 2025. School graphic" },
    ],
    honors: [
      "1,000th career point on January 31, 2026",
      "Most valuable player, La Jolla Country Day Sweet 16, December 2026",
      "All-WCAL first team, 2025 and 2026",
      "Bay Area News Group honorable mention, 2026",
      "All tournament, La Jolla Country Day, December 2025",
      "Most valuable player, Sabrina Ionescu Showcase, 2024-25",
    ],
    notes: ["Committed to Washington. The school announced it on November 16, 2026."],
    seasons: [],
    log: [
      { ...WINDWARD, pts: 16 },
      { date: "2026-01-10", opp: "Ontario Christian", site: "N", res: "L 87-96 (2OT)", pts: 21, note: "Five three pointers", src: si },
      { date: "2025-03-11", opp: "Clovis West", site: "H", res: "W 64-60", pts: 11, reb: 6, note: "NorCal final, with three assists", src: school },
      { date: "2025-02-28", opp: "Pinewood", site: "N", res: "W 59-51", pts: 17, reb: 3, note: "Section final", src: school },
      { date: "2025-02-07", opp: "St. Ignatius", site: "A", res: "W 63-37", pts: 19, note: "The 100th league win in a row", src: school },
      { date: "2024-12-19", opp: "Clackamas", site: "N", res: "W 83-77 (OT)", pts: 14, note: "Nike Tournament of Champions", src: si },
    ],
    logTitle: "From the game stories", source: SOURCE, through: "2026-12-12",
  },
  {
    name: "Tee McCarthy",
    photo: "",
    honors: [
      "All tournament, La Jolla Country Day Sweet 16, December 2026",
      "All-WCAL first team, 2025 and 2026",
      "Most valuable player, La Jolla Country Day, December 2025",
      "Bay Area News Group honorable mention, 2026",
      "All tournament, Nike Tournament of Champions and La Jolla Country Day, December 2024",
    ],
    notes: ["Committed to UC Irvine. The school announced it on November 16, 2026."],
    seasons: [],
    log: [
      { ...MCNAMARA, pts: 14 },
      { ...WINDWARD, pts: 10 },
      { date: "2026-02-27", opp: "Archbishop Riordan", site: "N", res: "W 90-31", pts: 10, note: "Section final", src: school },
      { date: "2026-01-10", opp: "Ontario Christian", site: "N", res: "L 87-96 (2OT)", pts: 10, reb: 11, note: "Six assists", src: `${si}, rebounds and assists On3` },
      { date: "2025-02-28", opp: "Pinewood", site: "N", res: "W 59-51", pts: 16, reb: 3, note: "Section final", src: school },
      { date: "2024-12-19", opp: "Clackamas", site: "N", res: "W 83-77 (OT)", pts: 10, note: "Nike Tournament of Champions", src: si },
    ],
    logTitle: "From the game stories", source: SOURCE, through: "2026-12-21",
  },
  {
    name: "Eva Rios",
    photo: "", seasons: [],
    notes: ["Led the Monarchs with 20 points as a freshman in the triple overtime semifinal of the Nike Tournament of Champions."],
    log: [{ ...MCNAMARA, pts: 20, note: "Team high" }],
    logTitle: "From the game stories", source: "Points as the San Francisco Chronicle printed them on December 28, 2026.", through: "2026-12-21",
  },
  {
    name: "Zion Patterson",
    photo: "", seasons: [],
    notes: ["Committed to Cal State San Marcos. The school announced it on November 16, 2026."],
    log: [{ ...WINDWARD, pts: 5 }], logTitle: "One game in print", source: "MaxPreps has the points of one game this season.", through: "2026-12-12",
  },
  {
    name: "Megan Liu",
    photo: "", seasons: [],
    notes: ["Committed to UC Santa Cruz. The school announced it on November 16, 2026."],
    log: [{ ...WINDWARD, pts: 3 }], logTitle: "One game in print", source: "MaxPreps has the points of one game this season.", through: "2026-12-12",
  },
  {
    name: "Rihanna Henderson",
    photo: "", seasons: [], notes: [],
    log: [{ ...WINDWARD, pts: 2 }], logTitle: "One game in print", source: "MaxPreps has the points of one game this season.", through: "2026-12-12",
  },
  {
    name: "Megha Nimmagadda",
    photo: "", seasons: [], notes: [],
    log: [{ ...WINDWARD, pts: 2 }], logTitle: "One game in print", source: "MaxPreps has the points of one game this season.", through: "2026-12-12",
  },
  {
    name: "Vibha Bangalore",
    photo: "", seasons: [], log: [],
    notes: ["Committed to Case Western Reserve. The school announced it on November 16, 2026."],
  },
  {
    name: "Chloe Sunarto",
    photo: "", seasons: [], log: [],
    notes: ["Committed to Willamette. The school announced it on November 16, 2026."],
  },
];

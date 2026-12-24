// CHAMPIONSHIPS
// The school's own list (dpathletics.org team page, read Dec. 24, 2026): three
// league titles, nine district titles, four state titles. Title game details
// come from game stories; see research/REPORT.md. Titles before 2012 are listed
// by year only because no source gives a score, an opponent or a coach.
//   tag   the small line on the banner (class or league), written as the school writes it
export const levels = [
  { key: "state", label: "PIAA State Champions", short: "State", plural: "state championships", one: "state championship", chase: true },
  { key: "district", label: "District Champions", short: "District", plural: "district titles", one: "district title", chase: true },
  { key: "league", label: "League Champions", short: "League", plural: "league titles", one: "league title", chase: false },
];

export const titles = [
  { year: 1971, season: "1970-71", level: "league", tag: "Suburban League", note: "Suburban League champions, as listed by the school" },
  { year: 1979, season: "1978-79", level: "league", tag: "BAL", note: "BAL champions, as listed by the school" },
  { year: 1985, season: "1984-85", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1989, season: "1988-89", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1996, season: "1995-96", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 1999, season: "1998-99", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 2005, season: "2004-05", level: "district", tag: "District 1 A", note: "District 1 Class A, as listed by the school" },
  { year: 2005, season: "2004-05", level: "league", tag: "SCCL", note: "SCCL champions, as listed by the school" },
  { year: 2011, season: "2010-11", level: "district", tag: "District 1 AA", coach: "Bill Frio", record: "19-7", note: "District 1 Class AA, as listed by the school" },
  { year: 2012, season: "2011-12", level: "district", tag: "District 1 AA", coach: "Bill Frio", record: "11-14", note: "District 1 Class AA, as listed by the school" },
  { year: 2022, season: "2021-22", level: "state", tag: "PIAA 3A", coach: "Jason Fisher", record: "19-8", opponent: "Aliquippa", score: "76-58", site: "Giant Center, Hershey", when: "March 26, 2022", photos: [
    { src: "/photos/title-2022-banner.jpg", alt: "The 2022 Devon Prep team in front of the school with a PIAA 3A State Champions banner and the trophy draped with a net", w: 1600, h: 1066, wide: true, caption: "2022 PIAA Class 3A champions, back at school with the banner and the trophy. Photo from the school's site." },
  ] },
  { year: 2024, season: "2023-24", level: "district", tag: "District 12 3A", coach: "Jason Fisher", record: "15-13", opponent: "Math, Civics and Sciences", score: "53-33", site: "West Philadelphia High School" },
  { year: 2024, season: "2023-24", level: "state", tag: "PIAA 3A", coach: "Jason Fisher", record: "15-13", opponent: "Franklin Area", score: "60-56", site: "Giant Center, Hershey", when: "March 23, 2024", photos: [
    { src: "/photos/title-2024-hershey-bound.jpg", alt: "The 2024 Devon Prep team in a gym, each player holding up a Hershey bar", w: 1440, h: 754, wide: true, caption: "Hershey bars after the state semifinal win, March 19, 2024. Photo from the team's Instagram." },
    { src: "/photos/title-2024-net.jpg", alt: "A backboard and rim with the net cut off", w: 1290, h: 699, caption: "The net came home, March 23, 2024" },
    { src: "/photos/title-2024-trophy.jpg", alt: "The 2024 Class 3A state championship trophy and a net on a car seat", w: 800, h: 1000, caption: "The 2024 trophy" },
    { src: "/photos/title-2024-floor.jpg", alt: "Devon Prep players and the bench celebrate on the floor as the clock shows zero", w: 960, h: 1200, caption: "The bench empties during the 2024 state run. Posted March 21, 2024." },
    {"src": "/photos/title-2024-storm.jpg", "alt": "Students and players pile together on the court after the double overtime quarterfinal", "w": 1016, "h": 1200, "caption": "The floor after the double overtime quarterfinal, March 16, 2024"},
    {"src": "/photos/title-2024-doyle.jpg", "alt": "Shane Doyle, No. 5, shouts in celebration during the 2024 quarterfinal", "w": 1016, "h": 1200, "caption": "No. 5 Shane Doyle in the quarterfinal, March 2024"},
    {"src": "/photos/title-2024-ft.jpg", "alt": "A Devon Prep player lines up a free throw in the 2024 quarterfinal", "w": 1014, "h": 1200, "caption": "At the line in the quarterfinal"},
    {"src": "/photos/title-2024-semifinal.jpg", "alt": "Devon Prep players help a teammate up during the semifinal against Math, Civics and Sciences", "w": 960, "h": 1200, "caption": "The semifinal against Math, Civics and Sciences, March 19, 2024"},
    {"src": "/photos/title-2024-walk.jpg", "alt": "Five Devon Prep players walk off the floor smiling, arms around each other", "w": 960, "h": 1200, "caption": "Walking off after the semifinal"},
    {"src": "/photos/title-2024-crowd.jpg", "alt": "Students crowd together on the floor in celebration", "w": 960, "h": 1200, "caption": "The student section on the floor, March 2024"},
    {"src": "/photos/banquet-2024.jpg", "alt": "Players stand under the 2024 state champions banner at the program banquet", "w": 1135, "h": 596, "caption": "Under the banner at the banquet, April 2024", "wide": true},
    {"src": "/photos/banquet-2024-all.jpg", "alt": "The whole program gathered around the state trophy at the banquet", "w": 1132, "h": 594, "caption": "The whole program with the trophy, April 2024"},
  ] },
  { year: 2025, season: "2024-25", level: "district", tag: "District 12 4A", coach: "Jason Fisher", record: "23-4", note: "District 12 Class 4A, as listed by the school" },
  { year: 2025, season: "2024-25", level: "state", tag: "PIAA 4A", coach: "Jason Fisher", record: "23-4", opponent: "Berks Catholic", score: "55-39", site: "Giant Center, Hershey", when: "March 27, 2025", photos: [
    {"src": "/photos/ring-night-2025.jpg", "alt": "Players with their medals behind the 2024 and 2025 state trophies and championship signs", "w": 639, "h": 480, "caption": "Ring night for the 2025 champions, November 2025. Photo from the team's Instagram.", "wide": true},
    {"src": "/photos/title-2025-scoreboard.jpg", "alt": "The Giant Center scoreboard reading Devon Prep 55, Berks Catholic 39 with the clock at zero", "w": 800, "h": 501, "caption": "The final board at the Giant Center: 55-39"},
    {"src": "/photos/title-2025-stands.jpg", "alt": "The 2025 state final seen from the stands at the Giant Center", "w": 720, "h": 448, "caption": "The 2025 final from the stands"},
    { src: "/photos/title-2025-trophy.jpg", alt: "The 2025 state championship trophy wrapped in a net and buckled into a car seat", w: 800, h: 1000, caption: "The 2025 trophy, buckled in for the ride home" },
    { src: "/photos/seniors-2025.jpg", alt: "Six Devon Prep players in suits in the gym, each holding up three fingers", w: 1440, h: 1080, wide: true, caption: "Three fingers up in the gym, April 2025. Photo from the team's Instagram." },
    {"src": "/photos/capitol-2025.jpg", "alt": "The 2025 team in jackets and ties in front of the Pennsylvania State Capitol", "w": 1080, "h": 810, "caption": "The champions at the State Capitol in Harrisburg, May 2025"},
    {"src": "/photos/capitol-chamber-2025.jpg", "alt": "Seven players with a host inside a chamber of the State Capitol", "w": 1080, "h": 810, "caption": "Inside the Capitol, May 2025"},
    {"src": "/photos/capitol-room-2025.jpg", "alt": "The 2025 team standing in a wood panelled hearing room at the Capitol", "w": 1080, "h": 810, "caption": "Harrisburg, May 2025"},
  ] },
  { year: 2026, season: "2025-26", level: "state", tag: "PIAA 4A", coach: "Jason Fisher", record: "10-18", opponent: "Obama Academy", score: "58-41", site: "Giant Center, Hershey", when: "March 19, 2026", last: true, photos: [
    { src: "/photos/team-2026-champions.jpg", alt: "The 2026 Devon Prep team and coaches with the PIAA Class 4A trophy and champions sign at the Giant Center", w: 1800, h: 1200, wide: true, caption: "2026 PIAA Class 4A champions at the Giant Center. Photo from the school's athletics site." },
    { src: "/photos/title-2026-final-shot.jpg", alt: "A Devon Prep player rises to the basket during the 2026 Class 4A final", w: 1400, h: 934, caption: "The 2026 final" },
    { src: "/photos/title-2026-pit.jpg", alt: "Devon Prep students in gold cheer at the 2026 Class 4A championship game", w: 1600, h: 1067, caption: "The Devon Pit in Hershey, 2026" },
    { src: "/photos/title-2026-arms.jpg", alt: "Devon Prep players stand arm in arm under the Giant Center scoreboard", w: 1400, h: 934, caption: "Arm in arm at the Giant Center" },
    { src: "/photos/title-2026-trophy.jpg", alt: "The 2026 state championship trophy and net buckled into a car seat at night", w: 750, h: 1000, caption: "The trophy on the way home, March 19, 2026" },
    { src: "/photos/layup-road-2026.jpg", alt: "A Devon Prep player lays the ball in during the second round game against Valley View", w: 1200, h: 800, caption: "Second round against Valley View, March 10, 2026" },
    { src: "/photos/above-the-rim-2026.jpg", alt: "John Doogan, No. 21, goes up to the rim, seen from above the basket", w: 1200, h: 800, caption: "No. 21 at the rim during the 2026 state run" },
    { src: "/photos/layup-2026.jpg", alt: "A Devon Prep player lays the ball in during a 2026 playoff game", w: 1200, h: 800, caption: "On the road in the 2026 state tournament" },
    { src: "/photos/drive-2026.jpg", alt: "A Devon Prep player drives past a defender, seen from above", w: 1200, h: 800, caption: "From above, 2026 state tournament" },
    { src: "/photos/huddle-2026.jpg", alt: "The Devon Prep coaches and players in a timeout huddle", w: 1200, h: 800, caption: "Timeout during the 2026 run" },
    { src: "/photos/trophies-ride.jpg", alt: "State championship trophies and nets buckled into the seats of a car", w: 1200, h: 900, caption: "The trophies take a ride, March 2026" },
  ] },
];

// Deep runs that did not end with a banner.
export const deepRuns = [
  { year: 2010, what: "District 1 Class AA final", note: "A 19-6 season under Bill Frio that also reached the second round of the state tournament." },
  { year: 2021, what: "Catholic League semifinal", note: "9-5 in the third season in the Philadelphia Catholic League." },
  { year: 2023, what: "PIAA Class 3A quarterfinal", note: "Wins over Saucon Valley and Mid Valley, then a one point loss to Trinity." },
  { year: 2025, what: "Catholic League semifinal", note: "Played Roman Catholic at the Palestra on Feb. 19, 2025, five weeks before the state final." },
];

// One real photo for the banner block on the home page and the top of the
// Championships page: the program's own picture of all four state trophies.
export const bannerPhoto = { src: "/photos/trophies-four.jpg", alt: "Four PIAA state championship trophies in a row, each draped with a net", w: 1438, h: 753, caption: "The four state trophies: 2022, 2024, 2025 and 2026. Photo from the team's Instagram." };

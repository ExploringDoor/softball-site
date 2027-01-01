// COACHES. Every line is from research/REPORT.md, sections 3 and 6.
// The head coach is confirmed for 2026-27 by the school's own varsity page (read December 25, 2026).

export const headCoach = {
  name: "Taylor Trevisan",
  title: "Head Coach",
  since: "2018-19",
  photo: "/photos/coach/taylor-trevisan.jpg",
  photoPos: "50% 20%",
  photoShort: "Pictured as a Chestnut Hill College player, 2013-14",
  photoNote: "As a player, before a game for Chestnut Hill College in 2013-14. Picture from the college's roster page.",
  wide: { src: "/photos/coach/trevisan-chc-2.jpg", w: 750, h: 520, alt: "Taylor Trevisan, in a gold Chestnut Hill jersey with the number 14, brings the ball up the floor", caption: "Taylor Trevisan '09 as a player for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "70% 20%", from: "college" },
  homeLine: "Salesianum class of 2009. State champions in 2023 and in the state final three years running, 2022 to 2024.",
  bio: [
    "Taylor Trevisan is a Salesianum graduate, class of 2009, and was a senior on the 2008-09 team that went 14-9. He is in his ninth season as head coach.",
    "He walked on at Saint Joseph's and later earned a scholarship there, then played his graduate season at Chestnut Hill College in 2013-14: 27 starts, 14.5 points and 6.3 rebounds a game, team most valuable player and the league's player of the month for December 2013. He joined the Chestnut Hill staff the next year.",
    "Salesianum hired him for the 2018-19 season. His teams reached the state semifinal in 2021, the state final in 2022, won the state championship in 2023 and played for it again in 2024. At school he teaches social studies and is the sports media manager.",
  ],
  // No source prints a career or school record for him, so the site shows none: no careerBase, no
  // stops, no total. His seasons are listed one by one on his page, each from its own source.
  seasonsNote: "Each season's record is listed by itself. No source prints a career total, so this site does not show one.",
  photosTitle: "As a player at Chestnut Hill College, 2013-14",
  milestones: [],
  honors: [
    "State champions, 2023",
    "State finalists, 2022 and 2024",
    "State semifinalists, 2021",
  ],
  timeline: [
    { date: "2009", text: "Graduates from Salesianum after a 14-9 senior season." },
    { date: "2013-14", text: "Graduate season at Chestnut Hill College: 14.5 points and 6.3 rebounds a game, team most valuable player." },
    { date: "2018-19", text: "First season as head coach at Salesianum, 12-10 and a state quarterfinal." },
    { date: "2019-20", text: "Unbeaten in the Catholic Conference, 5-0." },
    { date: "March 2021", text: "State semifinal as the No. 2 seed, a 43-42 loss to Smyrna." },
    { date: "March 2022", text: "State final as the No. 1 seed." },
    { date: "March 11, 2023", text: "State champions, 48-44 over William Penn at a sold out Bob Carpenter Center." },
    { date: "March 9, 2024", text: "A third straight state final, 56-53 to Dover." },
    { date: "Dec. 1, 2026", text: "Wins the first Salesianum game played with a shot clock, 76-65 over Germantown Academy." },
  ],
  photos: [
    { src: "/photos/coach/trevisan-chc-5.jpg", w: 750, h: 520, alt: "Taylor Trevisan, in a gold Chestnut Hill jersey, looks up at the rim in traffic", caption: "Playing for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "50% 30%", from: "college" },
    { src: "/photos/coach/trevisan-chc-8.jpg", w: 750, h: 520, alt: "Taylor Trevisan, in a gold Chestnut Hill jersey, passes around a defender in front of a full gym", caption: "Playing for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "50% 40%", from: "college" },
  ],
};

export const staff = [
  { name: "Preston Dogan", role: "Assistant Coach", note: "", photo: "" },
  { name: "Katie Godfrey", role: "Athletic Director", note: "Athletic director since 2021, the first woman in the job at Salesianum.", photo: "" },
];
export const staffNote = "The school's own page names the head coach only. Preston Dogan is listed as an assistant for 2026-27 on MaxPreps. Brendan Haley '82 and Dan Stroud were on the bench for the 2023 title, and no 2026-27 listing was found for them.";
export const staffPhotos = [];

// Every head coach found. Years and records are left blank where no source prints them. A total
// that is only our own sum of season records (Haley, Trevisan) is left blank too.
export const coachHistoryNote = "A record is shown only where a source prints it. The others are blank, not zero. Season by season records are on the Every Season page.";
export const coachHistory = [
  { name: "Fr. Francis Mahoney", years: "1912-13", w: null, l: null, note: "Directed the first Salesianum team, made up of the junior class. How long he stayed is not recorded." },
  { name: "Art Malloy", years: "1921-22 to 1923-24", w: null, l: null, note: "17-11 in the Philadelphia Catholic League. Reached the 1923 league title game." },
  { name: "Buck Magill", years: "1924-25 to 1926-27, and 1932-33", w: null, l: null, note: "24-18 in the Philadelphia Catholic League." },
  { name: "Johnny Oakes", years: "1927-28 to 1931-32", w: null, l: null, note: "19-23 in the Philadelphia Catholic League." },
  { name: "Francis \"Mike\" McCall", years: "1933-34", w: null, l: null, note: "Class of 1924. 4-4 in the league. Delaware Sports Hall of Fame 2002, Salesianum Alumni Hall of Fame 2016." },
  { name: "Franny Walsh", years: "1934-35", w: 21, l: 3, note: "Class of 1928. 9-3 in the league. First team All Catholic as a player in 1928. Delaware Sports Hall of Fame 1991." },
  { name: "John \"Jocko\" Collins", years: "1935-36 to 1936-37", w: null, l: null, note: "21-7 in the league. Took the 1937 team to the league final at the Palestra." },
  { name: "Ott Smith", years: "1937-38 to 1942-43", w: null, l: null, note: "33-61 in the Philadelphia Catholic League." },
  { name: "Rev. \"Buzzy\" O'Neill", years: "1943-44 to 1947-48", w: null, l: null, note: "Five years as basketball coach. Delaware Sports Hall of Fame 1982." },
  { name: "Rev. John Birkenheuer", years: "1948-49 to 1956-57", w: 133, l: 41, note: "Nine years without a losing season. Delaware coach of the year in 1954. The gym carries his name. Delaware Sports Hall of Fame 1988, Salesianum Alumni Hall of Fame 2014." },
  { name: "Jim Hagan", years: "1957-58 to 1963-64", w: 118, l: 26, note: "Class of 1946. 118-26 in seven years. Delaware Sports Hall of Fame 1987, Salesianum Alumni Hall of Fame 2022." },
  { name: "Vinnie Scott", years: "1964-65 to 1966-67", w: null, l: null, note: "Delaware Sports Hall of Fame 2007." },
  { name: "Lou Bender", years: "Three seasons, years not found", w: null, l: null, note: "Followed Vinnie Scott. Coached Mike Gallagher and Angelo Rossi. Delaware Sports Museum and Hall of Fame member, 509-211 over his whole career, most of it at Delcastle." },
  { name: "Frank Brady", years: "Years not found", w: null, l: null, note: "Led the 1975 team to the school's first state final." },
  { name: "Angelo Rossi", years: "To 1982-83, first season not found", w: null, l: null, note: "Class of 1968. Took the 1983 team to the state final." },
  { name: "Mike LaPenta", years: "1983-84 to 1987-88", w: null, l: null, note: "Five seasons. Played on the 1975 finalists and was an assistant for the 1983 finalists." },
  { name: "Mike Gallagher", years: "1988-89 to 2011-12 (record through 2010-11)", w: 305, l: 209, note: "Class of 1969. 24 seasons, 20 state tournaments through 2011 and three state finals. The published 305-209 covers his first 23 seasons. Salesianum Alumni Hall of Fame 2014." },
  { name: "Brendan Haley", years: "2012-13 to 2017-18", w: null, l: null, note: "Class of 1982. State champions in 2014 and 2015, his second and third seasons." },
  { name: "Taylor Trevisan", years: "2018-19 to today", w: null, l: null, note: "Class of 2009. State champions in 2023, state finalists in 2022 and 2024.", current: true },
];

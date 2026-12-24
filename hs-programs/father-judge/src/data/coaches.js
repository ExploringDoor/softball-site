// COACHES. Sources in research/REPORT.md: Ted Silary's Catholic League coaching
// records, City of Basketball Love (June 3, 2021 and Oct. 14, 2026), the Inquirer
// (March 30, 2025 and Feb. 27, 2026), the school's Athletic Teams page.

export const headCoach = {
  name: "Chris Roantree",
  title: "Head Coach, class of 1999",
  since: "2021-22",
  photo: "",
  photoPos: "50% 15%",
  bio: [
    "Chris Roantree is a 1999 Father Judge graduate. He was a reserve junior forward on the 1998 Catholic League champions and a third team All-Catholic pick as a senior, playing for Bill Fox.",
    "He played football at Lycoming College, where he had 14 sacks over his last three seasons on the defensive line, and earned an accounting degree. He started coaching in a Rhawnhurst rec league in 2007, ran the Northeast Sting AAU program and coached with Team Final.",
    "From 2013 to 2021 he was John Mosco's top assistant at Archbishop Wood. Wood won the Catholic League in 2017 and 2021 and the PIAA Class 5A state title in 2017.",
    "Father Judge named him head coach on June 3, 2021. On Feb. 23, 2025 his Crusaders beat Roman Catholic at the Palestra for the school's first Catholic League title since the 1998 team he played on. Five weeks later they beat Roman again in Hershey for the first state championship in school history. They won the league again in 2026 as the sixth seed. 2026-27 is his sixth season.",
  ],
  // 9-11, 11-12, 16-8, 23-8, 18-12. Counted: see careerNote.
  careerBase: { w: 77, l: 51, through: "2025-26" },
  careerNote: "Counted from Ted Silary's records for 2021-22 and the MaxPreps game lists since, through the latest final on the schedule. The 2024-25 game list adds up to 23-8; the Inquirer printed that season as 24-7.",
  stops: [
    { school: "Father Judge", years: "2021-22 to today", w: 77, l: 51, here: true },
  ],
  milestones: [],
  honors: [
    "PIAA Class 6A state champions, 2025",
    "Catholic League champions, 2025 and 2026",
    "Catholic League champion as a Father Judge player, 1998",
    "Third team All-Catholic, 1999",
    "Assistant on Archbishop Wood's 2017 Catholic League, District 12 and state champions",
  ],
};

// Assistants named by the Inquirer on Feb. 27, 2026. No 2026-27 staff list is published.
export const staff = [
  { name: "Bill Koch", role: "Assistant Coach", note: "Father Judge class of 1967. On the basketball staff since 1979. Coached the JV for 30 seasons and won 606 games. School Hall of Fame, 2015." },
  { name: "Jim Reeves", role: "Assistant Coach", note: "First team All-City in 1998. 21 points and 10 rebounds in the 1998 Catholic League final." },
  { name: "Brian Bond", role: "Assistant Coach", note: "Member of the 1998 Catholic League champions." },
  { name: "Marc Rodriguez", role: "Strength and Conditioning", note: "Class of 2017. The first 1,000 point scorer in school history, with 1,260." },
];
export const staffNote = "Staff as named by the Inquirer and Northeast Times in February 2026. A coach gets his picture here when a photo with his name on it is on file; until then the tile shows his initials.";
// Group pictures of the staff from the program's own posts. Neither post says who is who, so no names.
export const staffPhotos = [
  { src: "/photos/more/staff-iolani-2026.jpg", w: 1080, h: 808, alt: "Eight members of the Father Judge staff in matching team shirts under the 'Iolani Classic banner", caption: "The staff at the 'Iolani Classic in Honolulu, December 2026" },
  { src: "/photos/more/2026-team-staff.jpg", w: 1080, h: 810, alt: "The 2025-26 team and coaches stand together at the banquet", caption: "Team and coaches at the banquet, May 26, 2026" },
];
export const staffPhotoNote = "Both pictures are from the program's own Instagram, @fjhoops. Neither post says who is who, so no names are put to faces here.";

export const coachHistory = [
  { name: "Charles \"Buddy\" Donnelly", years: "1955-56 to 1961-62", w: 99, l: 54, note: "The first coach. 62-39 in the league, first place in the North four years running, league finals in 1958 and 1959. School Hall of Fame, 2008." },
  { name: "Ed Scullin", years: "1962-63", w: 6, l: 15, note: "4-11 in the league. Came from North Catholic." },
  { name: "Charley Greenberg", years: "1963-64 to 1973-74", w: 165, l: 70, note: "111-37 in the league. League finals in 1966, 1968 and 1973. A La Salle star who also taught English. School Hall of Fame, 1998." },
  { name: "Bob Degnan", years: "1973-74", w: 9, l: 6, note: "Finished the 1973-74 season, 9-5 in the league." },
  { name: "Bill Fox", years: "1974-75 to 1984-85, 1986-87 to 1998-99, 2000-01 to 2004-05", w: 545, l: 269, note: "321-121 in the league in 29 seasons. Catholic League champions in 1975, 1977 and 1998. 26 playoff trips. The gym was named for him on Feb. 17, 2006. School Hall of Fame, 2007." },
  { name: "Ron Zawacki", years: "1985-86", w: 14, l: 12, note: "10-6 in the league. A Father Judge graduate who played on the 1967 team." },
  { name: "Rich Miller", years: "1999-00", w: 15, l: 10, note: "7-7 in the league. A Father Judge graduate." },
  { name: "Frank Cahill", years: "2005-06 to 2008-09", w: 52, l: 48, note: "29-27 in the league." },
  { name: "Sean Tait", years: "2009-10 to 2020-21", w: 132, l: 133, note: "Father Judge class of 1995, first team All-Catholic as a player. Catholic League Co-Coach of the Year and his 100th win in 2017." },
  { name: "Chris Roantree", years: "2021-22 to today", w: 77, l: 51, note: "Class of 1999. State champions in 2025, Catholic League champions in 2025 and 2026. Record through 2025-26, counted from the game lists.", current: true },
];

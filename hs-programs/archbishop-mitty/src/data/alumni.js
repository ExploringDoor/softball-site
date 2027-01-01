// ALUMNAE: playing now, the pros, and the all time greats. From research/data.json (currentCollege2026_27, alumni, hallOfFame).

// FACES. from "college": the roster headshot on the college's own site. from "commons": Wikimedia Commons.
export const portraits = {
  "McKenna Woliczko": { src: "/photos/alumni/mckenna-woliczko.jpg", pos: "50% 20%", from: "school" },
  "Morgan Cheli": { src: "/photos/alumni/morgan-cheli.jpg", pos: "50% 10%", from: "college", url: "https://uconnhuskies.com/sports/womens-basketball/roster/morgan-cheli/15820" },
  "Devin Cosgriff": { src: "/photos/alumni/devin-cosgriff.jpg", pos: "50% 10%", from: "college", url: "https://mgoblue.com/sports/womens-basketball/roster/devin-cosgriff/28503" },
  "Maya Hernandez": { src: "/photos/alumni/maya-hernandez.jpg", pos: "50% 30%", from: "college", url: "https://lmulions.com/sports/womens-basketball/roster/player/maya-hernandez" },
  "Haley Hernandez": { src: "/photos/alumni/haley-hernandez.jpg", pos: "50% 8%", from: "college", url: "https://ucirvinesports.com/sports/womens-basketball/roster/haley-hernandez/7738" },
  "Niyati Bangalore": { src: "/photos/alumni/niyati-bangalore.jpg", pos: "50% 10%", from: "college", url: "https://athletics.cmu.edu/sports/wbkb/2026-27/bios/bangalore_niyati_b70b" },
  "Danielle Robinson": { src: "/photos/alumni/danielle-robinson.jpg", pos: "50% 18%", from: "commons", author: "Lorie Shaull", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", url: "https://commons.wikimedia.org/wiki/File:Danielle_Robinson_in_2019_(cropped).jpg" },
  "Haley Jones": { src: "/photos/alumni/haley-jones.jpg", pos: "35% 10%", from: "commons", author: "John Mac", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", url: "https://commons.wikimedia.org/wiki/File:Haley_Jones_2025_(cropped).jpg" },
  "Kerri Walsh Jennings": { src: "/photos/alumni/kerri-walsh-jennings.jpg", pos: "50% 5%", from: "commons", author: "Aleksey Toritsyn", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", url: "https://commons.wikimedia.org/wiki/File:Grand_Slam_Moscow_2011,_Set_2_-_102_(cropped).jpg" },
};

export const alumniAsOf = "2027-01-01";
// One line under the college list, for what the lines cannot say themselves.
export const collegeNote = "McKenna Woliczko's line is from December 29, 2026. Iowa has played once since and her numbers from that game were not found.";

// Playing in college this season. line: the last box score found with the player in it. season: averages as the college prints
// them. extra: one honor the college prints. Divisions follow from the conference.
export const college = [
  { name: "McKenna Woliczko", classOf: 2026, school: "Iowa", level: "NCAA Division I", pos: "F", year: "Fr.", line: "14 points, 7 rebounds, 6 assists at Illinois", lineDate: "2026-12-29", season: "11.9 points and 6.8 rebounds in 14 games", extra: "National freshman of the week, December 15, 2026, from the U.S. Basketball Writers Association", url: "https://hawkeyesports.com/sports/wbball/roster/player/mckenna-woliczko" },
  { name: "Devin Cosgriff", classOf: 2026, school: "Michigan", level: "NCAA Division I", pos: "G", year: "Fr.", line: "", lineDate: "", note: "13 games as a freshman, the latest at Purdue on January 1", season: "", url: "https://mgoblue.com/sports/womens-basketball/roster/devin-cosgriff/28503" },
  { name: "Emma Cook", classOf: 2026, school: "UC San Diego", level: "NCAA Division I", pos: "G", year: "Fr.", line: "", lineDate: "", note: "Last played December 31 against Cal State Fullerton", season: "3.0 points and 1.2 rebounds in 12 games", url: "https://ucsdtritons.com/sports/womens-basketball/roster/emma-cook/14975" },
  { name: "Abi James", classOf: 2026, school: "Cal State San Marcos", level: "NCAA Division II", pos: "F", year: "Fr.", line: "8 points, 4 rebounds at Cal State Monterey Bay", lineDate: "2026-12-31", season: "9.5 points and 6.4 rebounds in 10 games", url: "https://csusmcougars.com/sports/womens-basketball/roster/abi-james/8690" },
  { name: "Sofia-Lynn Teresi", classOf: 2026, school: "Claremont-Mudd-Scripps (Harvey Mudd)", level: "NCAA Division III", pos: "G", year: "Fr.", line: "8 points, 3 assists vs Bowdoin", lineDate: "2026-12-30", season: "11.7 points and 3.1 rebounds in 10 games", extra: "Conference offensive player of the week in November 2026", url: "https://www.cmsathletics.org/sports/womens-basketball/roster/sofia-lynn-teresi/23215" },
  { name: "Niyati Bangalore", classOf: 2025, school: "Carnegie Mellon", level: "NCAA Division III", pos: "G", year: "So.", line: "", lineDate: "", note: "10 games this season, the latest at Dickinson on December 30", season: "", url: "https://athletics.cmu.edu/sports/wbkb/2026-27/bios/bangalore_niyati_b70b" },
  { name: "Rena Robinson", classOf: 2025, school: "Illinois Wesleyan", level: "NCAA Division III", pos: "G", year: "So.", line: "11 points, 3 assists, 2 rebounds vs Agnes Scott", lineDate: "2026-12-30", season: "8.3 points and 3.0 rebounds in 12 games", url: "https://www.iwusports.com/sports/womens-basketball/roster/rena-robinson/22674" },
  { name: "Morgan Cheli", classOf: 2024, school: "UConn", level: "NCAA Division I", pos: "G", year: "So.", line: "", lineDate: "", note: "On the 2026-27 roster, five games so far", season: "", extra: "NCAA champion in 2025", url: "https://uconnhuskies.com/sports/womens-basketball/roster/morgan-cheli/15820" },
  { name: "Elana Weisman", classOf: 2024, school: "Bucknell", level: "NCAA Division I", pos: "G/F", year: "Jr.", line: "15 points, 9 rebounds, 3 assists at Colgate", lineDate: "2026-12-30", season: "11.3 points and 5.4 rebounds in 14 games", url: "https://bucknellbison.com/sports/womens-basketball/roster/elana-weisman/13935" },
  { name: "Belle Bramer", classOf: 2024, school: "Lehigh", level: "NCAA Division I", pos: "G/F", year: "Jr.", line: "13 points, 6 rebounds at Vermont", lineDate: "2026-11-15", season: "6.5 points and 2.8 rebounds in 4 games", extra: "Patriot League all tournament team, March 2026", url: "https://lehighsports.com/sports/womens-basketball/roster/belle-bramer/20206" },
  { name: "Maya Hernandez", classOf: 2023, school: "Loyola Marymount", level: "NCAA Division I", pos: "F", year: "Sr.", line: "21 points, 8 rebounds, 4 assists vs Seattle U", lineDate: "2026-12-31", season: "", extra: "First team all conference in 2025-26", url: "https://lmulions.com/sports/womens-basketball/roster/player/maya-hernandez" },
  { name: "Haley Hernandez", classOf: 2023, school: "UC Irvine", level: "NCAA Division I", pos: "G", year: "Sr.", line: "", lineDate: "", note: "10 games this season, the latest against Long Beach State on December 31", season: "", url: "https://ucirvinesports.com/sports/womens-basketball/roster/haley-hernandez/7738" },
  { name: "Layla Woods", classOf: 2023, school: "Chapman", level: "NCAA Division III", pos: "F", year: "Sr.", line: "26 points, 10 rebounds vs Whitworth", lineDate: "2026-12-29", season: "13.5 points and 6.2 rebounds in 10 games", extra: "First team all conference in 2024-25", url: "https://athletics.chapman.edu/sports/womens-basketball/roster/layla-woods/9850" },
];

// Professionals, basketball first.
export const pros = [
  { name: "Haley Jones", classOf: 2019, league: "WNBA", team: "Atlanta Dream, Phoenix Mercury and Dallas Wings", detail: "Sixth pick of the 2023 draft out of Stanford, where she was the most outstanding player of the 2021 Final Four. Signed with Dallas again in June 2026" },
  { name: "Danielle Robinson", classOf: 2007, league: "WNBA", team: "San Antonio, Phoenix, Minnesota, Las Vegas, Indiana and Atlanta, 2011 to 2023", detail: "Sixth pick of the 2011 draft out of Oklahoma. All-Star in 2013, 2014 and 2015 and the league's assists leader in 2013. An assistant coach with the Los Angeles Sparks since 2025" },
  { name: "Maureen (Formico) Caloiaro", classOf: 1982, league: "Europe", team: "", detail: "Played professionally in Europe after Pepperdine, then came back to Mitty as an assistant coach on the 2007 and 2008 state champions" },
  { name: "Kerri Walsh Jennings", classOf: 1996, league: "Beach volleyball", team: "", detail: "Olympic gold in 2004, 2008 and 2012 and bronze in 2016" },
  { name: "Keilani (Ricketts) Tumanuvao", classOf: 2009, league: "Pro softball", team: "USSSA Pride", detail: "On Mitty's 2007 and 2008 state champions in basketball before her softball career" },
];

// ALL TIME GREATS.
export const greats = [
  { name: "Haley Jones", classOf: 2019, pos: "Guard", honors: ["Naismith national player of the year, 2019", "State player of the year, 2019", "McDonald's All-American, 2019", "School scoring record, 2,127 points"], note: "WCAL player of the year in 2018 and 2019, and the only Mitty player on Cal-Hi Sports' all time list of state players of the year." },
  { name: "Kerri Walsh Jennings", classOf: 1996, pos: "", honors: ["State champion, 1995", "School scoring record for 23 years"], note: "24 points, 14 rebounds, eight steals and seven blocks in the 1995 section final, then the program's first state championship." },
  { name: "Danielle Robinson", classOf: 2007, pos: "Point guard", honors: ["State champion, 2007", "WCAL player of the year, 2006 and 2007"], note: "The league's player of the year on the 31-4 team that won the 2007 state championship." },
  { name: "McKenna Woliczko", classOf: 2026, pos: "Forward", honors: ["McDonald's All-American, 2026", "NorCal player of the year, 2023, 2024 and 2026", "WCAL player of the year, 2023, 2024 and 2026", "1,892 points and 835 rebounds"], note: "Most valuable player of the Nike Tournament of Champions in 2023 and 2024." },
  { name: "Morgan Cheli", classOf: 2024, pos: "Guard", honors: ["McDonald's All-American, 2024", "Naismith first team All-American, 2024", "WCAL player of the year, 2022", "More than 1,000 points"], note: "Averaged 15 points, 7.3 assists, 5.3 rebounds and 3.1 steals as a senior on a 30-1 team, per UConn." },
  { name: "Kelli Hayes", classOf: 2014, pos: "Guard", honors: ["State champion, 2012", "Section player of the year, 2012, 2013 and 2014", "WCAL player of the year, 2013 and 2014"], note: "25 points in the 2012 section final as a sophomore. Played 141 games at UCLA." },
  { name: "Rometra Craig", classOf: 2000, pos: "Guard", honors: ["State champion, 1999", "26 points in the 2000 section final"], note: "Led the 31-0 team with 22 points in the 1999 section final. Later played at USC." },
  { name: "Ashley Hiraki", classOf: 2020, pos: "", honors: ["WCAL player of the year, 2020", "All state second team, 2020", "NorCal Open champion, 2020"], note: "Player of the year in the league and in the section on the 26-3 team of 2019-20." },
  { name: "Justina Williams", classOf: 1995, pos: "", honors: ["State champion, 1995"], note: "16 points, six steals and 10 of 10 free throws in the fourth quarter of the 1994 section final." },
  { name: "Khalilah Daniels", classOf: 2003, pos: "", honors: ["WCAL player of the year, 2003", "NorCal champion, 2003"], note: "The first WCAL player of the year from Mitty, on a 32-3 team. Led the 2003 section final with 16 points." },
];

// THE SCHOOL'S ATHLETIC HALL OF FAME, women's basketball names and teams, as the school lists them.
export const hall = [
  { name: "Haley Jones", role: "Class of 2019", inducted: 2026 },
  { name: "Kelli Hayes", role: "Class of 2014", inducted: 2023 },
  { name: "The 2006-07 team", role: "State champions, Hall of Champions", inducted: 2023 },
  { name: "The 2007-08 team", role: "State champions, Hall of Champions", inducted: 2023 },
  { name: "Sue Phillips", role: "Head coach, Hall of Honor in 2017, and in the first class as an athlete in 1998", inducted: 1998 },
  { name: "The 1994-95 team", role: "State champions, Hall of Champions", inducted: 2017 },
  { name: "Keilani (Ricketts) Tumanuvao", role: "Class of 2009, softball and basketball", inducted: 2015 },
  { name: "Kristin Iwanaga", role: "Class of 2001, volleyball and basketball", inducted: 2013 },
  { name: "Danielle Robinson", role: "Class of 2007", inducted: 2013 },
  { name: "Aimee Grzyb", role: "Class of 2000", inducted: 2009 },
  { name: "Rometra Craig", role: "Class of 2000", inducted: 2007 },
  { name: "Justina Williams", role: "Class of 1995, basketball, field hockey and softball", inducted: 2005 },
  { name: "Melissa Glazebrook", role: "Class of 1998", inducted: 2005 },
  { name: "The 1998-99 team", role: "State champions, Hall of Champions", inducted: 2005 },
  { name: "Diane (Korbel) Hanna", role: "Class of 1991, basketball, swimming and track", inducted: 2002 },
  { name: "Kerri Walsh Jennings", role: "Class of 1996, volleyball and basketball", inducted: 2002 },
  { name: "Helen Gengras", role: "Head coach, Hall of Honor", inducted: 2001 },
  { name: "Maureen (Formico) Caloiaro", role: "Class of 1982, volleyball, basketball and softball", inducted: 1998 },
  { name: "Regina Ann Reilly", role: "Class of 1982, volleyball, basketball and softball", inducted: 1998 },
  { name: "Katherine Stahl", role: "Class of 1992, field hockey, basketball, soccer and softball", inducted: 1998 },
];

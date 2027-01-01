// COACHES. Facts from research/data.json (headCoach, coaches, staff) and REPORT.md section 3.
// Nothing about the coach's own story or family is on this site: see the keep off list in REPORT.md.

export const headCoach = {
  name: "Andre Chevalier",
  title: "Head Coach",
  since: "2017-18",
  photo: "",                        // the school's staff portrait host does not allow automated reading
  photoPos: "50% 15%",
  photoNote: "",
  wide: null,
  homeLine: "Four state titles in his first nine seasons as head coach, and the Cal-Hi Sports State Coach of the Year for 2024-25.",
  bio: [
    "Andre Chevalier was named head coach on April 17, 2017, after two seasons as associate head coach. His first team won the CIF State Open Division title. His teams have won four state titles (2018, 2019, 2025, 2026), three CIF Southern Section Open Division titles (2019, 2020, 2026) and five regional titles, and are 4-0 in state finals.",
    "Cal-Hi Sports named him State Coach of the Year for 2024-25 and has named four of his teams State Team of the Year: 2018, 2019, 2020 and 2026.",
    "He played at Cleveland High in Reseda and at Cal State Northridge from 1990 to 1994, where he left as the school's career leader in points (1,311), assists (481) and steals (252). He scored 38 points in his last college game, a 73-68 win at San Diego State. He is in the Matador Hall of Fame.",
    "Before Sierra Canyon he was head coach at Cleveland High, an assistant at Cal State Northridge, and head coach of the girls and then the boys at Oaks Christian, where both won CIF Southern Section titles. Cal-Hi Sports also lists a stop at Valley Torah.",
  ],

  // THE COUNT TOWARD 500. No source prints his career record today, so the kit's own career number stays off
  // (careerBase: null) and lib/program.js adds in words: the last printed total, the finished seasons since, and
  // this season's wins on the schedule. Nothing here is typed again when a result is entered.
  careerBase: null,
  printedWins: {
    w: 456,
    through: "2025-03-14",          // the state final, the last game of 2024-25
    season: "2024-25",
    by: "the school",
    on: "2025-03-21",               // "Meanwhile, Chevalier recorded his 456th career victory."
    url: "https://www.sierracanyonschool.org/news/2025-03-21/boys-basketball-wins-fourth-state-title-victory",
  },
  printedHere: {
    w: 207, l: 40,
    season: "2024-25",
    by: "Cal-Hi Sports",
    on: "2025-03-28",               // "His career wins include a 207-40 mark at Sierra Canyon."
    url: "https://www.calhisports.com/2025/03/28/state-coach-of-year-andre-chevalier/",
  },
  // MaxPreps prints "Streak 25W" at the end of 2025-26. The run since is counted from schedule.js.
  streakBase: { n: 25, season: "2025-26", by: "MaxPreps" },

  stops: [
    { school: "Cleveland High (Reseda)", years: "Head coach at 24, two stints", note: "City Section semifinals three times in six years" },
    { school: "Cal State Northridge", years: "Assistant coach from 1998" },
    { school: "Oaks Christian", years: "From 2007", note: "Girls head coach, then boys head coach. A CIF Southern Section title with each: the boys won Division 4A in 2011, 66-48 over Buckley" },
    { school: "Valley Torah", years: "Years not found", note: "Named by Cal-Hi Sports" },
    { school: "Sierra Canyon", years: "Associate head coach 2015-16 and 2016-17, head coach since April 17, 2017", here: true },
  ],
  hereNote: "No source prints a record for his stops before Sierra Canyon.",
  milestones: [
    { n: 450, date: "2025-02-12", text: "Win 450: 69-66 in overtime over Redondo Union in the CIF Southern Section playoffs, per Cal-Hi Sports." },
    { n: 456, date: "2025-03-14", text: "Win 456: the Division I state final, 58-53 over Lincoln of Stockton, per the school." },
  ],
  honors: [
    "Cal-Hi Sports State Coach of the Year, 2024-25",
    "Cal-Hi Sports State Team of the Year: 2018, 2019, 2020, 2026",
    "BurlisonOnBasketball Coach of the Year, 2018",
    "Matador Hall of Fame, Cal State Northridge. The men's basketball MVP award there carries his name",
    "CIF Southern Section champion with three programs: Oaks Christian girls, Oaks Christian boys and Sierra Canyon",
  ],
  timeline: [
    { date: "1990 to 1994", text: "Plays at Cal State Northridge and leaves as its career leader in points (1,311), assists (481) and steals (252)." },
    { date: "1998", text: "Assistant coach at Cal State Northridge." },
    { date: "2007", text: "Goes to Oaks Christian, where his girls and then his boys win CIF Southern Section titles." },
    { date: "2011", text: "Oaks Christian boys win CIF-SS Division 4A, 66-48 over Buckley, the same year Sierra Canyon wins Division 5A." },
    { date: "2015", text: "Comes to Sierra Canyon as associate head coach." },
    { date: "April 17, 2017", text: "Named head coach." },
    { date: "March 24, 2018", text: "State Open Division champions in his first season: 75-62 over Sheldon." },
    { date: "2019", text: "CIF-SS Open and State Open Division champions at 32-3." },
    { date: "Feb. 28, 2020", text: "A second straight CIF-SS Open Division title, 59-48 over Mater Dei. The regional title follows and the state final is cancelled." },
    { date: "Feb. 12, 2025", text: "Win 450, in overtime over Redondo Union." },
    { date: "March 14, 2025", text: "State Division I champions, his 456th win. Cal-Hi Sports names him State Coach of the Year." },
    { date: "March 14, 2026", text: "State Open Division champions at 30-1, his fourth state title in four finals." },
  ],
  // Two of his title teams. Nobody in them is named: no caption or roster proves who stands where.
  photosTitle: "Two of his title teams",
  photos: [
    { src: "/photos/2018-state-champions.jpg", w: 966, h: 756, alt: "Players in dark Sierra Canyon jerseys and their coaches pose on the court with the state championship trophy.", caption: "His first team as head coach, with the State Open Division trophy. Golden 1 Center, March 24, 2018", pos: "50% 30%" },
    { src: "/photos/2025-state-champions.jpg", w: 1173, h: 1101, alt: "Sierra Canyon players in black jerseys and staff in white pose on the court with the state championship trophy, a net and their medals.", caption: "The 2024-25 team with the Division I trophy on the night of his 456th win. Golden 1 Center, March 14, 2025", pos: "50% 30%" },
  ],
};

// The school's team list and MaxPreps agree on one assistant. The others are printed by one of the two only.
export const staff = [
  { name: "Sandell Jones", role: "Assistant Coach", note: "On the school's team list and on MaxPreps, which prints Sandy Jones." },
  { name: "Mitch Getz", role: "Coach", note: "On the school's team list." },
  { name: "Logan Hartley", role: "Coach", note: "On the school's team list." },
  { name: "Chris Madden", role: "Assistant Coach", note: "On the MaxPreps staff page." },
  { name: "Chris Howe", role: "Assistant Coach", note: "On the MaxPreps staff page." },
];
export const staffNote = "The school's own 2026-27 team list and the MaxPreps staff page, both read on January 1, 2027, agree only on Andre Chevalier and Sandell Jones. Each other name stands on one of the two lists.";
export const staffPhotos = [];

// Every head coach a source names. No page names the coach for 2006-07 to 2009-10, 2011-12 or 2012-13.
export const coachHistory = [
  { name: "Ryan Silver", years: "2010-11", note: "Coach of the 2011 CIF-SS Division 5A champions, per the CIF Southern Section record book. His first and last seasons were not found." },
  { name: "Ty Nichols", years: "Through 2016-17", w: 125, l: 27, source: "the school's release of April 17, 2017", note: "State Division V champions, 2015, and four straight Gold Coast League titles. His first season was not confirmed." },
  { name: "Andre Chevalier", years: "2017-18 to today", note: "Four state titles, three CIF-SS Open Division titles, five regional titles.", current: true },
];
export const coachHistoryNote = "Andre Chevalier's record is the last one printed, by Cal-Hi Sports on March 28, 2025. Ty Nichols's is the one the school printed when he left in April 2017. It covers more seasons than the four this site can confirm under his name, which add up to 108-18. No page names the coach of the first four seasons on record, of 2011-12 or of 2012-13.";

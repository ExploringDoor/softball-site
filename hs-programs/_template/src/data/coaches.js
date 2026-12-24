// COACHES
// PLACEHOLDER people for a made up program. Replace all of it.
// The head coach must be this season's coach, confirmed by a source from this year.

export const headCoach = {
  name: "Chris Sample",
  title: "Head Coach",
  since: "2014-15",                 // first season in charge here
  photo: "",                        // "/photos/coach.jpg" or "" (the page is designed to look finished without one)
  photoPos: "50% 15%",
  // Short paragraphs, facts only, each one from a source.
  bio: [
    "Placeholder biography. Chris Sample took over the Hawks before the 2014-15 season after eight years at Example Central.",
    "A second paragraph goes here: where the coach played, taught and coached before, and what the program has won since.",
  ],
  // Career head coaching record through the END of last season, every school.
  // The site adds this season's results from schedule.js on its own.
  careerBase: { w: 359, l: 167, through: "2025-26" },
  // Every stop as a head coach. here: true marks this program.
  stops: [
    { school: "Example Central", years: "2006-07 to 2013-14", w: 131, l: 78 },
    { school: "Template High", years: "2014-15 to today", w: 228, l: 89, here: true },
  ],
  // Milestone wins, oldest first. Leave [] when no source lists them.
  milestones: [
    { n: 100, date: "2012-01-17", text: "Win 100, at Example Central." },
    { n: 200, date: "2018-02-02", text: "Win 200, a conference win at home." },
    { n: 300, date: "2023-01-10", text: "Win 300, on the road at Lorem Ridge." },
  ],
  honors: [
    "Conference Coach of the Year: 2016, 2019, 2023, 2026",
    "State Coach of the Year: 2019",
  ],
};

// Assistants and other staff. Leave [] and the page says the staff will be posted.
export const staff = [
  { name: "Sam Placeholder", role: "Associate Head Coach", note: "Twelfth season on the bench." },
  { name: "Jamie Example", role: "Assistant Coach", note: "Template High class of 2009." },
  { name: "Drew Standin", role: "JV Head Coach", note: "" },
  { name: "Reese Tester", role: "Freshman Coach", note: "" },
];

// Every head coach in program history, oldest first. w and l may be null when
// the record is not known. The Every Season page filters by these names.
export const coachHistory = [
  { name: "Walt Placeholder", years: "1961-62 to 1978-79", w: 197, l: 130, note: "Record known from 1964-65 on." },
  { name: "Ray Example", years: "1979-80 to 1997-98", w: 333, l: 175, note: "State champions, 1987." },
  { name: "Dana Standin", years: "1998-99 to 2013-14", w: 261, l: 160, note: "" },
  { name: "Chris Sample", years: "2014-15 to today", w: 228, l: 89, note: "State champions, 2019. Record through 2025-26.", current: true },
];

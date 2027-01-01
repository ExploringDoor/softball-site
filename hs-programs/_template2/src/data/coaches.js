// COACHES
// PLACEHOLDER people for a made up program. Replace all of it.
// The head coach must be this season's coach, confirmed by a source from this year.

export const headCoach = {
  name: "Chris Sample",
  title: "Head Coach",
  since: "2014-15",                 // first season in charge here
  // A portrait about 480 x 600: "/photos/coaches/first-last.jpg", or "" for a tile with initials.
  // photoNote says where it is from, or "".
  photo: "/photos/placeholder-face-6.svg",
  photoPos: "50% 15%",
  photoNote: "Placeholder: staff photo from the school's site.",
  // One wide action photo of the coach, the same photo object as in photos.js, or null. The home
  // block uses it with layout "wide", and it leads the pictures on the coach page.
  wide: { src: "/photos/placeholder-wide.svg", w: 1600, h: 1000, alt: "Coach Sample talks to the team in a huddle", caption: "Before the home opener, December 2026" },
  // One sentence for the home page. "" and the block says how long the coach has been here.
  homeLine: "A state title, three district titles and more than 375 career wins.",
  // Short paragraphs, facts only, each one from a source.
  bio: [
    "Placeholder biography. Chris Sample took over the Zephyrs before the 2014-15 season after eight years at Example Central.",
    "A second paragraph goes here: where the coach played, taught and coached before, and what the program has won since.",
  ],
  // Career head coaching record at every school through the END of the season in through,
  // normally last season. The site adds any later season from seasons.js and this season's
  // finals from schedule.js, so take this season's games OUT of a total that already has them.
  // l: null when a source prints only the wins. The whole thing null when no source has a total.
  careerBase: { w: 376, l: 167, through: "2025-26" },
  // Every stop as a head coach. here: true marks this program. note is optional.
  // w and l may be null: the row then says the record was not found.
  stops: [
    { school: "Example Central", years: "2006-07 to 2013-14", w: 148, l: 78 },
    { school: "Template High", years: "2014-15 to today", w: 228, l: 89, here: true },
  ],
  // Said beside the record here, when it needs a word of explanation. "" to drop it.
  hereNote: "Record at Template High from the season list on this site, with this season's finals.",
  // Milestone wins, oldest first. Leave [] when no source lists them.
  milestones: [
    { n: 100, date: "2012-01-17", text: "Win 100, at Example Central." },
    { n: 200, date: "2017-12-19", text: "Win 200, a conference win at home." },
    { n: 300, date: "2023-01-10", text: "Win 300, on the road at Lorem Ridge." },
  ],
  honors: [
    "Conference Coach of the Year: 2016, 2019, 2023, 2026",
    "State Coach of the Year: 2019",
  ],
  // The coach's story in dates, oldest first. date is any text. Leave [] to drop it.
  timeline: [
    { date: "2006", text: "Named head coach at Example Central." },
    { date: "2014", text: "Hired at Template High." },
    { date: "March 23, 2019", text: "State champions, 62-51 over Specimen East." },
    { date: "Feb. 16, 2026", text: "Third district title in charge of the Zephyrs." },
  ],
  // More pictures of the coach: the same photo objects as in photos.js. Leave [] for none.
  photos: [],
};

// Assistants and other staff. Leave [] and the page says the staff will be posted.
//   name, role, note, photo ("/photos/coaches/first-last.jpg" or ""), photoPos
export const staff = [
  { name: "Sam Placeholder", role: "Associate Head Coach", note: "Twelfth season on the bench.", photo: "/photos/placeholder-face-3.svg", photoPos: "50% 15%" },
  { name: "Jamie Example", role: "Assistant Coach", note: "Template High class of 2009." },
  { name: "Drew Standin", role: "JV Head Coach", note: "" },
  { name: "Reese Tester", role: "Freshman Coach", note: "" },
];
// One line under the staff list (where it came from, what is missing). "" to drop it.
export const staffNote = "Placeholder: staff as listed by the school, November 2026.";
// Group pictures of the staff, never matched to names without proof. Same photo objects as photos.js.
export const staffPhotos = [];

// Every head coach in program history, oldest first. w and l may be null when the
// record is not known. current: true marks this season's coach: type the record through
// the END of last season, the site adds this season's results on its own.
// Use the same names as coach in seasons.js: the Every Season page filters by them.
export const coachHistory = [
  { name: "Walt Placeholder", years: "1961-62 to 1978-79", w: 197, l: 130, note: "Record known from 1964-65 on." },
  { name: "Ray Example", years: "1979-80 to 1997-98", w: 333, l: 175, note: "State champions, 1987." },
  { name: "Dana Standin", years: "1998-99 to 2013-14", w: 261, l: 160, note: "" },
  { name: "Chris Sample", years: "2014-15 to today", w: 228, l: 89, note: "State champions, 2019.", current: true },
];

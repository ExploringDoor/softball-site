// COACHES. Typed from research/REPORT.md section 3 and research/data.json (headCoach, staff, coaches).
// Alicia Komaki is confirmed as head coach for 2026-27 by the school's 2026-2027 Athletic Contacts sheet
// and by the Hillsboro News-Times of Dec. 31, 2026.

export const headCoach = {
  name: "Alicia Komaki",
  title: "Head Coach",
  since: "2012-13",
  photo: "/photos/coaches/alicia-komaki-2019.jpg",
  photoPos: "50% 12%",
  photoNote: "From the school's athletics site, posted in October 2019.",
  photoShort: "School photo, 2019",
  wide: null,
  homeLine: "Five CIF State championships since 2012-13, three CIF Southern Section titles and the 2022 WBCA national coach of the year award. This is her 15th season.",
  bio: [
    "Alicia Komaki has been the head coach since 2012-13, and 2026-27 is her 15th season. She is also one of Sierra Canyon's athletic directors.",
    "She played at Troy High School in Fullerton for Kevin Kiernan, was a Cal-Hi Sports all state pick in 2002 and had her jersey retired there. She studied at Long Beach State and holds a master's degree in athletic administration.",
    "She was Troy's junior varsity head coach at 19 and later a varsity assistant, then spent two seasons on the Mater Dei staff before Sierra Canyon hired her for 2012-13. Her first varsity team had six players. It won the section, the regional and the state title.",
    "Her teams have won five CIF State championships (2013, 2014, 2015, 2019 and 2022), five Southern California regional titles, three CIF Southern Section titles (2013, 2023 and 2026) and nine league titles.",
  ],
  // No source prints her current record, so there is no career number, no bar and no count up.
  // The printed anchors are in milestones and timeline below.
  careerBase: null,
  stops: [
    { school: "Sierra Canyon", years: "2012-13 to today", here: true },
  ],
  hereNote: "",
  // The coach page counts the wins this site lists since the last milestone below and fills in {n} and {day}.
  sinceNote: "Her 300th win was on Dec. 30, 2023, as the school reports it. The results listed on this site show {n} wins since then, through {day}. That is this site's own count: no source prints her current total.",
  milestones: [
    { n: 300, date: "2023-12-30", text: "Win 300, the West Coast Jamboree final: 68-57 over Folsom at Dublin High School. Reported by the school on Dec. 31, 2023 and again on Jan. 19, 2024." },
  ],
  honors: [
    "WBCA High School National Coach of the Year, 2022 (Pat Summitt Trophy)",
    "Cal-Hi Sports State Coach of the Year, 2019",
    "Los Angeles Times and Daily News Coach of the Year, 2019, per her camp bio",
    "Naismith National High School Coach of the Year finalist, 2023",
    "Jordan Brand Classic coach, 2019 and 2023",
    "USA Basketball court coach at the 2017 U16 trials",
    "Nike Hoop Summit staff, 2023, and selected to coach there in 2025",
  ],
  timeline: [
    { date: "2002", text: "Cal-Hi Sports all state as a player at Troy High School in Fullerton." },
    { date: "2012", text: "Hired at Sierra Canyon. Her first varsity team has six players." },
    { date: "March 22, 2013", text: "First state title: 47-33 over Pinewood in the CIF State Division V final." },
    { date: "March 28, 2015", text: "A third straight state title, 69-56 over Brookside Christian in Division IV." },
    { date: "March 9, 2019", text: "First Open Division state title, 69-51 over Pinewood, to finish 33-1." },
    { date: "March 27, 2019", text: "Cal-Hi Sports names her State Coach of the Year and prints her record after seven seasons: 182-43." },
    { date: "March 12, 2022", text: "Fifth state title, 85-61 over Archbishop Mitty. She is the WBCA national coach of the year that spring." },
    { date: "Feb. 25, 2023", text: "First CIF-SS Open Division title, 70-57 over Etiwanda at Honda Center." },
    { date: "Dec. 30, 2023", text: "Win 300, in the West Coast Jamboree final against Folsom." },
    { date: "Feb. 28, 2026", text: "Second CIF-SS Open Division title, 69-62 over Ontario Christian at Toyota Arena." },
    { date: "Dec. 12, 2026", text: "Wins the 'Iolani Classic in Honolulu, 60-40 over South Shore of Brooklyn in the final." },
  ],
  photos: [
    { src: "/photos/coaches/komaki-300-crop.jpg", w: 375, h: 400, alt: "Alicia Komaki in a navy Sierra Canyon warm up jacket, looking down with a smile", caption: "From the school's post on her 300th win, January 2024", pos: "50% 20%" },
  ],
};

// Assistants as MaxPreps lists them. The school's own page names no girls basketball staff.
export const staff = [
  { name: "Kyle Davies", role: "Assistant Coach", note: "" },
  { name: "Hiroshi Abdul", role: "Assistant Coach", note: "" },
  { name: "Steve Vear", role: "Assistant Coach", note: "Also a director of the Nike Basketball Camp at Sierra Canyon School." },
  { name: "Shacquille Dawkins", role: "Assistant Coach", note: "" },
];
export const staffNote = "Assistants as MaxPreps lists them (updated Nov. 14, 2026). The school's own page names no girls basketball staff, so titles and years on the bench are not shown.";
export const staffPhotos = [];

// Every head coach a source names, oldest first. Only one coach before 2012-13 is named anywhere.
// unsure: the spelling could not be confirmed, so the name stands on the Coaching Staff page only, with its note.
export const coachHistory = [
  { name: "T.J. Konx", years: "2008-09", unsure: true, note: "Named by CIF-SS as the coach of the 2009 Division VIAA champions. The spelling is the section's and could not be confirmed." },
  { name: "Alicia Komaki", years: "2012-13 to today", note: "Five CIF State titles, five regional titles, three CIF-SS titles and nine league titles.", current: true },
];
export const coachHistoryNote = "No page names the head coach for 2006-07, 2007-08 or 2009-10 to 2011-12. No source prints a record for either coach listed, so none is shown.";

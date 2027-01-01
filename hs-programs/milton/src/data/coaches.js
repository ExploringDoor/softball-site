// COACHES
// Head coach and staff as MaxPreps lists them for 2026-27 (read January 1, 2027).
// No career total is printed by a source through the end of a season, so careerBase is null:
// the one printed anchor, the 400th career win on Jan. 31, 2025 (Appen Media), is a dated milestone.

export const headCoach = {
  name: "Allen Whitehart",
  title: "Head Coach",
  since: "2017-18",
  photo: "",                        // no picture of the coach from a source the site may use
  photoPos: "50% 15%",
  photoNote: "",
  photoShort: "",
  wide: null,
  homeLine: "Tenth season at Milton. State champions in 2021, state semifinals in 2020 and 2024, and a 400th career win on January 31, 2025.",
  bio: [
    "Allen Whitehart was named Milton's head coach in May 2017, chosen from more than 70 applicants. \"I think [Milton is] the best job in the state of Georgia for basketball,\" he told Appen Media that week. 2026-27 is his tenth season with the Eagles.",
    "He came to Milton after three years as an assistant and four seasons as head coach at Centennial (2006-07 to 2009-10), five seasons at Buford (2010-11 to 2014-15) and one at Etowah (2016-17), where the team won its first region championship and its first state tournament game in 12 seasons.",
    "His teams have played in four state finals at three schools: Centennial in 2007, Buford in 2011 and 2014, and Milton in 2021, when the Eagles beat Berkmar 52-47 at the Macon Coliseum for the Class AAAAAAA championship. At Milton he has also reached the state semifinals in 2020 and 2024, won four straight region championships from 2019 to 2022, and won the Beach Ball Classic in December 2020.",
  ],
  careerBase: null,
  // Every stop as a head coach. Records only where a source prints them.
  stops: [
    { school: "Centennial", years: "2006-07 to 2009-10", w: 97, l: 25, source: "Appen Media, May 16, 2017", note: "Class AAAAA state runner-up in 2007" },
    { school: "Buford", years: "2010-11 to 2014-15", w: 115, l: 42, source: "Appen Media, May 16, 2017", note: "State runner-up in Class AA in 2011 and Class AAA in 2014" },
    { school: "Etowah", years: "2016-17", w: 20, l: 10, source: "MaxPreps", note: "Region champions" },
    { school: "Milton", years: "2017-18 to today", here: true },
  ],
  hereNote: "",
  // The one milestone a source prints.
  milestones: [
    { n: 400, date: "2025-01-31", text: "Win No. 400 as a head coach: 63-56 over Johns Creek on senior night. Reported by Appen Media on February 4, 2025." },
  ],
  // What the site itself can count since that night. Read by the coach page: it adds the wins of
  // every finished season after "after" and this season's finals, and prints the day.
  since400: { rest: 5, restOf: "2024-25", after: "2024-25" },
  honors: [
    "Class AAAAAAA Coach of the Year, 2020-21 (Sandy's Spiel)",
    "Region Coach of the Year at Milton: 2019, 2020 and 2024 (Sandy's Spiel)",
    "Class AAAAA Coach of the Year at Centennial (Appen Media)",
    "Class AAA Coach of the Year at Buford (Appen Media)",
    "The Times of Gainesville Coach of the Year, 2011",
  ],
  timeline: [
    { date: "2006", text: "Becomes head coach at Centennial after three years as an assistant there." },
    { date: "March 9, 2007", text: "Takes Centennial to the Class AAAAA state final at Gwinnett Arena." },
    { date: "2010", text: "Takes over at Buford. State finals follow in 2011 (Class AA) and 2014 (Class AAA)." },
    { date: "2016-17", text: "One season at Etowah: 20-10 and a region championship." },
    { date: "May 2017", text: "Named head coach at Milton from more than 70 applicants." },
    { date: "February 2019", text: "Region 5-AAAAAAA champions, the first of four straight region titles." },
    { date: "Feb. 29, 2020", text: "State semifinal against Wheeler at Buford City Arena. Milton finishes 26-5." },
    { date: "Dec. 31, 2020", text: "Beach Ball Classic champions in Myrtle Beach, 70-57 over Calvary Christian of Florida." },
    { date: "March 13, 2021", text: "State champions: Milton 52, Berkmar 47 at the Macon Coliseum." },
    { date: "March 2, 2024", text: "State semifinal against Grayson at Georgia State University." },
    { date: "Jan. 31, 2025", text: "His 400th win as a head coach, 63-56 over Johns Creek." },
    { date: "Dec. 16, 2025", text: "Milton retires the jersey of Bruce Thornton, who started all 120 games of his four seasons with the Eagles." },
  ],
  photos: [],
};

// Assistants, as the MaxPreps 2026-27 staff page lists them.
export const staff = [
  { name: "Kendrick Reid", role: "Assistant Coach", note: "" },
  { name: "Antwan Flowers", role: "Assistant Coach", note: "" },
  { name: "Donaven Hairston", role: "Assistant Coach", note: "" },
  { name: "Kevin Golston", role: "Assistant Coach", note: "" },
  { name: "Ryan Koudele", role: "Assistant Coach", note: "" },
];
export const staffNote = "Staff as listed on the MaxPreps 2026-27 staff page, read January 1, 2027.";
export const staffPhotos = [];

// Every head coach on record, oldest first. No source prints a coach's record at Milton, so none
// is shown here: the seasons are on the Every Season page.
export const coachHistory = [
  { name: "Van Keys", years: "Late 1990s to early 2000s", note: "A Milton graduate. Nine seasons, per GPB. The exact years were not found." },
  { name: "Joe Eineker", years: "To 2005-06", note: "State tournament teams in 2005 and 2006. His first season was not found." },
  { name: "Dave Burnett", years: "2006-07", note: "State tournament team in 2007." },
  { name: "David Boyd", years: "2007-08 to 2011-12", note: "State champions in 2010 and 2012. State runner-up in 2009 and 2011." },
  { name: "Van Keys", years: "2012-13", note: "" },
  { name: "Matt Kramer", years: "2013-14 to 2016-17", note: "" },
  { name: "Sean Revels", years: "2017", note: "Region 5-AAAAAAA champions." },
  { name: "Allen Whitehart", years: "2017-18 to today", note: "State champions in 2021. State semifinals in 2020 and 2024.", current: true },
];
export const coachHistoryNote = "Coach by season from the MaxPreps history page, GPB and Appen Media. No coach is known before the late 1990s, including the coach of the 1958 and 1959 state tournament teams.";

// COACHES. Facts from research/data.json (headCoach, coaches, staff) and the results on the schedule.

export const headCoach = {
  name: "Pat Clatchey",
  title: "Head Coach, class of 1980",
  since: "1992-93",
  classOf: 1980,                    // a graduate of the school he coaches
  photo: "",                        // no picture of the coach may be used (the school's picture hosts refuse automated reading)
  photoPos: "50% 15%",
  photoNote: "",
  wide: null,
  homeLine: "A 1980 graduate of the Mount in his 35th season as its head coach. Every one of his wins has come here.",
  bio: [
    "Pat Clatchey, class of 1980, is in his 35th season as head coach at his own school. He has taken the Gaels to 9 Baltimore Catholic League Tournament titles, 12 BCL regular season titles and 8 MIAA A Conference titles.",
    "He started with the Mount's freshman team at age 20 and went 72-19 with it, spent three years on the staff at UMBC, and took over the varsity in 1992 at 29. He coached in the 2009 McDonald's All-American Game.",
    "The Baltimore Catholic League lists him third all time in wins among Maryland boys coaches, behind Morgan Wootten and Butch Waller. His record in BCL regular season games was 316-139 through 2025-26, and 53-25 in the BCL Tournament.",
  ],
  // 881-287 in his first 34 seasons (the league's coaching history; the 34 season records on this site add up to it).
  // The league's notes of December 24, 2026 print 896-287 after the 15-0 start. The site adds this season's finals.
  careerBase: { w: 881, l: 287, through: "2025-26" },
  // The last total a source prints, with the day it stands at (the notes are dated a day later). Signature.jsx and
  // CoachPage.jsx say in words how today's number is worked out from it.
  printed: { w: 896, l: 287, through: "2026-12-23", by: "the Baltimore Catholic League" },
  stops: [
    { school: "Mount Saint Joseph", years: "1992-93 to today", w: 881, l: 287, here: true },
  ],
  hereNote: "881-287 through 2025-26 and 896-287 through December 23, 2026, as the Baltimore Catholic League prints it. Every final on the schedule since then is added.",
  milestones: [
    { n: 750, date: "2022-02-27", text: "Win 750, the MIAA A Conference championship: 63-60 over Mount Carmel." },
    { n: 782, date: "2023-02-06", text: "Win 782, 78-59 over Glenelg Country. It moved him to third all time among Maryland boys coaches." },
    { n: 800, date: "2023-12", text: "Win 800." },
    { n: 896, date: "2026-12-23", text: "Win 896, 48-47 in overtime over Mount Carmel, the last total the league has printed." },
  ],
  honors: [
    "BCL Coach of the Year (O. Ray Mullis Award): 1993, 2002, 2003, 2004, 2005, 2006, 2010, 2016 and 2026, the last two shared, per the league's list of winners",
    "Baltimore Sun Coach of the Year: 2004, 2006, 2020",
    "Varsity Sports Network Coach of the Decade",
    "Coached in the 2009 McDonald's All-American Game",
  ],
  timeline: [
    { date: "1980", text: "Graduates from Mount Saint Joseph." },
    { date: "1992", text: "Takes over the varsity at 29, after coaching the Mount's freshman team to a 72-19 record and three years on the staff at UMBC." },
    { date: "1993", text: "BCL Coach of the Year after his first season." },
    { date: "March 4, 2003", text: "First BCL Tournament title, 49-48 over Archbishop Spalding, in a season that also brought the BCL regular season and MIAA A Conference titles." },
    { date: "2005-06", text: "38-1. BCL regular season, BCL Tournament and MIAA A Conference champions, No. 8 in USA Today." },
    { date: "2012 to 2014", text: "Three straight BCL Tournament titles." },
    { date: "Feb. 27, 2022", text: "Win 750 is the MIAA A Conference championship, 63-60 over Mount Carmel." },
    { date: "Feb. 6, 2023", text: "Win 782 moves him to third all time among Maryland boys coaches." },
    { date: "March 5, 2023", text: "Ninth BCL Tournament title, 59-50 over St. Maria Goretti, to finish 38-4." },
    { date: "December 2023", text: "Win 800." },
    { date: "Feb. 24, 2024", text: "Eighth MIAA A Conference title, 57-52 over Archbishop Spalding." },
    { date: "Dec. 23, 2026", text: "Win 896, in overtime over Mount Carmel, to start 15-0." },
  ],
  photos: [],
};

export const staff = [
  { name: "Jordon Griffin", role: "Assistant Coach", note: "On the bench for the 2022 and 2023 BCL Tournament titles." },
  { name: "Damien Jenifer", role: "Assistant Coach", note: "On the bench for the 2014, 2017, 2022 and 2023 BCL Tournament titles." },
  { name: "Danny Shand", role: "Assistant Coach", note: "" },
  { name: "Mike Brown", role: "Assistant Coach", note: "" },
];
export const staffNote = "Assistant coaches as the Baltimore Catholic League listed them on December 24, 2026. Earlier staffs from the league's tournament history.";
export const staffPhotos = [];

// Every head coach a source names. Nobody has found who coached before Gene Nieberlein, or the year he started.
export const coachHistory = [
  // quiet: nothing in the record column. Neither total is printed by a source: both are the season records
  // in the league's record book added up, so they stay in the small line and say so.
  { name: "Gene Nieberlein", years: "By 1962-63 to 1978-79", w: null, l: null, quiet: true, note: "His eight Baltimore Catholic League seasons, 1971-72 to 1978-79, add up to 145-62 in the league's record book. His first season and his record before 1971 were not found. All-MSA as a Mount player in 1954." },
  { name: "Pat Maggio", years: "1979-80 to 1991-92", w: null, l: null, quiet: true, note: "Two BCL Tournament finals, 1980 and 1982. His 13 seasons add up to 182-201 in the league's record book. An assistant to Gene Nieberlein before that." },
  { name: "Pat Clatchey", years: "1992-93 to today", w: 881, l: 287, note: "9 BCL Tournament titles, 12 BCL regular season titles, 8 MIAA A Conference titles.", current: true },
];

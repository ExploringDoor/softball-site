// COACHES. Built by _work/convert.py from research/data.json.
export const headCoach = {
  name: "Alex Mirabel",
  title: "Head Coach",
  since: "2014-15",
  photo: "/photos/coaches/alex-mirabel.jpg",
  photoPos: "50% 20%",
  photoNote: "Staff photo from the school's site.",
  wide: null,
  homeLine: "Five Hudson County titles, two sectional titles and two state finals since he took over in 2014.",
  bio: ["Alex Mirabel is in his 13th season as head coach of the Marauders. He was an assistant at Prep under Todd Decker and took over in 2014.", "His teams have won five Hudson County Tournament titles (2020, 2023, 2024, 2025 and 2026), two state sectional titles (2023 and 2026) and three division titles, and have played in two state finals.", "He coaches with the Dominican Republic National Team, teaches physical education at Prep and runs Coach Mirabel Hoops Academy. He has a bachelor's degree in history from New Jersey City University and a master's in special education from Grand Canyon University."],
  careerBase: null,
  stops: [{"school": "Saint Peter's Prep", "years": "2014-15 to today", "here": true}],
  hereNote: "No career total has been published for Coach Mirabel, so none is shown. Each of his seasons is listed below with the record its source printed.",
  sumSeasons: false,         // no source prints a total: the coach pages show the seasons, never our own sum
  milestones: [],
  honors: ["Hudson County Coach of the Year seven times, by various media outlets"],
  timeline: [{"date": "2014", "text": "Named head coach after serving as an assistant at Prep."}, {"date": "Feb. 29, 2020", "text": "First county title as head coach, 44-41 over Marist."}, {"date": "March 1, 2023", "text": "First sectional title as head coach, 56-55 over Bergen Catholic."}, {"date": "Feb. 17, 2024", "text": "A second straight county title, 73-67 in overtime over Hudson Catholic."}, {"date": "Feb. 21, 2026", "text": "Fourth straight county title, 54-43 over Hudson Catholic."}, {"date": "March 9, 2026", "text": "South sectional title, 59-46 over St. Joseph (Metuchen)."}, {"date": "March 12, 2026", "text": "The state final at Jersey Mike's Arena, an overtime loss to Bergen Catholic."}],
  photos: [],
};

export const staff = [
  {"name": "William James", "role": "Assistant Coach", "note": ""},
  {"name": "Mohamed Farih", "role": "Assistant Coach and Head JV Coach", "note": ""},
  {"name": "Chris Lora", "role": "Assistant Coach", "note": ""},
  {"name": "Ron Flowers", "role": "Assistant Coach", "note": ""},
  {"name": "Nick Fargo", "role": "Freshman Coach", "note": "Prep class of 1978."},
  {"name": "Renato Rodrigues", "role": "Statistician", "note": ""},
];
export const staffNote = "Staff as listed on the school basketball page, read December 25, 2026. The statistician is listed by MaxPreps.";
export const staffPhotos = [];

// Every head coach a source names. Nobody has been confirmed for 1961-62 to about 1996-97, or before 1949.
export const coachHistory = [
  {"name": "Hugh Doherty", "years": "Years not found", "w": null, "l": null, "note": "Class of 1909. Named by the school as an early coach. Athletic Hall of Fame, 2008"},
  {"name": "Roy Leenig", "years": "1949-50 to 1954-55", "w": null, "l": null, "note": "State champions in 1951, 1952, 1953, 1954 and 1955. Went on to coach Holy Cross. Legend of Prep, 1999"},
  {"name": "Jerry Halligan", "years": "1956-57 to 1960-61", "w": null, "l": null, "note": "State champions in 1959, state finals in 1957 and 1960, county champions in 1957, 1959 and 1961. His first and last seasons are not confirmed. Athletic Hall of Fame, 2005"},
  {"name": "Joe Macchi", "years": "To 2000-01", "w": null, "l": null, "note": "19-5 in 1999-00. County champions in 2001, the first title since 1963"},
  {"name": "George Alvarez", "years": "2001-02 to 2004-05", "w": null, "l": null, "note": "Reached the county final in 2005 and won a state tournament game as a No. 10 seed"},
  {"name": "Dennis Devaney", "years": "2005-06", "w": 5, "l": 16, "note": ""},
  {"name": "Mike Kelly", "years": "2006-07 to 2010-11", "w": null, "l": null, "end": "No published total", "note": "Four straight county titles, 2008 to 2011, and the 2010 sectional title. Season records are on the Every Season page"},
  {"name": "Todd Decker", "years": "2011-12 to 2013-14", "w": null, "l": null, "end": "No published total", "note": "Sectional champions in 2013 and 2014. 19-7, 23-7 and 26-5 in his three seasons"},
  {"name": "Alex Mirabel", "years": "2014-15 to today", "w": null, "l": null, "end": "No published total", "note": "Five county titles and two sectional titles. His seasons are on the head coach page", "current": true},
];

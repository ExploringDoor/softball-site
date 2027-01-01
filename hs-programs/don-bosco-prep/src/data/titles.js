// CHAMPIONSHIPS
// Built from research/data.json by _work/convert.py and counted against it.
// levels: the kinds of title, biggest first.
//   state      7, the number the NJSIAA record book prints for Don Bosco Prep
//   sectional  North Non-Public A (Parochial A before the 1970s). The NJSIAA sectional list starts
//              in 1961, so the count says "since 1961"
//   county     the Bergen County Jamboree, a county tournament played in season: minor, so it is
//              listed with its years and never added into a number of championships
// Only rows for Don Bosco Prep of Ramsey. The 1974 and 1976 Non-Public B runner-up rows in the
// NJSIAA state list belong to Don Bosco Tech of Paterson.
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "sectional", label: "North Sectional Champions", short: "Sectional", word: "North Champions", plural: "sectional titles since 1961", one: "sectional title since 1961" },
  { key: "county", label: "Bergen County Jamboree Champions", short: "Jamboree", plural: "Bergen County Jamboree titles", one: "Bergen County Jamboree title", minor: true },
];

export const titles = [
  { year: 1944, season: "1943-44", level: "state", note: "Beat Camden Catholic in the Non-Public A final. Score not found" },
  { year: 1966, season: "1965-66", level: "state", record: "25-2", opponent: "Christian Brothers Academy", score: "65-58", site: "Convention Hall, Atlantic City" },
  { year: 1968, season: "1967-68", level: "state", opponent: "Trenton Cathedral", score: "75-71", site: "Convention Hall, Atlantic City" },
  { year: 1970, season: "1969-70", level: "state", opponent: "Christian Brothers Academy", score: "83-71", site: "Convention Hall, Atlantic City" },
  { year: 2017, season: "2016-17", level: "state", coach: "Kevin Diverio", record: "30-2", opponent: "St. Augustine Prep", score: "69-66", date: "2017-03-11" },
  { year: 2018, season: "2017-18", level: "state", coach: "Kevin Diverio", record: "29-3", opponent: "Camden Catholic", score: "61-54", site: "RWJBarnabas Health Arena", date: "2018-03-10" },
  { year: 2024, season: "2023-24", level: "state", coach: "Kevin Diverio", record: "29-3", opponent: "Paul VI", score: "56-29", site: "Jersey Mike's Arena, Rutgers", date: "2024-03-08" },
  { year: 1965, season: "1964-65", level: "sectional", note: "North winner in Parochial A, per the NJSIAA list" },
  { year: 1966, season: "1965-66", level: "sectional", record: "25-2", note: "North winner in Parochial A, per the NJSIAA list" },
  { year: 1968, season: "1967-68", level: "sectional", note: "North winner in Parochial A, per the NJSIAA list" },
  { year: 1970, season: "1969-70", level: "sectional", note: "North winner in Parochial A, per the NJSIAA list" },
  { year: 2016, season: "2015-16", level: "sectional", coach: "Kevin Diverio", record: "27-4", opponent: "Seton Hall Prep", score: "73-53", date: "2016-03-10" },
  { year: 2017, season: "2016-17", level: "sectional", coach: "Kevin Diverio", record: "30-2", opponent: "Bergen Catholic", score: "60-59", date: "2017-03-07" },
  { year: 2018, season: "2017-18", level: "sectional", coach: "Kevin Diverio", record: "29-3", opponent: "St. Peter's Prep", score: "60-59", date: "2018-03-08" },
  { year: 2024, season: "2023-24", level: "sectional", coach: "Kevin Diverio", record: "29-3", opponent: "St. Peter's Prep", score: "56-42", date: "2024-03-04" },
  { year: 1973, season: "1972-73", level: "county", note: "Listed by NorthJerseySports.com. Opponent and score not found" },
  { year: 1978, season: "1977-78", level: "county", note: "Listed by NorthJerseySports.com. Opponent and score not found" },
  { year: 1997, season: "1996-97", level: "county", coach: "Kevin Diverio", note: "Listed by NorthJerseySports.com. Opponent and score not found" },
  { year: 2002, season: "2001-02", level: "county", coach: "Kevin Diverio", note: "Listed by NorthJerseySports.com. Opponent and score not found" },
  { year: 2004, season: "2003-04", level: "county", coach: "Kevin Diverio", record: "25-4", note: "Listed by NorthJerseySports.com. Opponent and score not found" },
  { year: 2006, season: "2005-06", level: "county", coach: "Kevin Diverio", record: "24-5", opponent: "St. Joseph Regional", score: "60-56", site: "Rothman Center", date: "2006-02-20" },
  { year: 2007, season: "2006-07", level: "county", coach: "Kevin Diverio", record: "21-5", note: "Beat Bergen Catholic in the final. Score not found" },
  { year: 2017, season: "2016-17", level: "county", coach: "Kevin Diverio", record: "30-2", note: "Beat Bergen Catholic in the final" },
  { year: 2018, season: "2017-18", level: "county", coach: "Kevin Diverio", record: "29-3", note: "Final against Bergen Catholic at the Rothman Center" },
  { year: 2023, season: "2022-23", level: "county", coach: "Kevin Diverio", record: "26-3", note: "Final against Bergen Catholic" },
  { year: 2024, season: "2023-24", level: "county", coach: "Kevin Diverio", record: "29-3", opponent: "Ramapo", score: "57-33", site: "Rothman Center", date: "2024-02-18" },
];

// Deep runs that did not end with a banner.
export const deepRuns = [
  { year: 2018, what: "Tournament of Champions final", note: "Beat Shawnee 49-39, then lost 61-52 to Roselle Catholic on March 18. Ron Harper Jr. scored 31 in the final, per his Rutgers bio" },
  { year: 2017, what: "Tournament of Champions final", note: "Beat Verona 61-51 and Linden 65-58, then lost 69-55 to the Patrick School on March 20" },
  { year: 2016, what: "State final", note: "Lost the Non-Public A final 83-50 to St. Augustine Prep on March 13" },
  { year: 2014, what: "Bergen County Jamboree final", note: "Lost to Teaneck" },
  { year: 2005, what: "Bergen County Jamboree final", note: "Lost to St. Joseph Regional" },
  { year: 1965, what: "State final", note: "Won the North, then lost the Parochial A final to Christian Brothers Academy" },
];

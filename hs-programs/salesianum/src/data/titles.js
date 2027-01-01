// CHAMPIONSHIPS. Three kinds, biggest first.
//   state    the three DIAA state championships (state association's list of champions)
//   city     city titles of the 1950s, from the school yearbooks
//   claimed  the three unofficial state titles the school's own basketball page claims, from the
//            years before Delaware had a state tournament
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "city", label: "City Champions", short: "City", plural: "Wilmington city titles", one: "Wilmington city title" },
  { key: "claimed", label: "Unofficial State Champions", short: "Unofficial", word: "Claimed", plural: "unofficial state titles", one: "unofficial state title",
    about: "Claimed on the school's own basketball page for 1923, 1927 and 1956, years before Delaware had a state tournament. They are the school's claim and are not counted with the three state championships." },
];

export const titles = [
  { year: 1923, season: "1922-23", level: "claimed", coach: "Art Malloy", note: "Claimed by the school. 9-1 in the Philadelphia Catholic League, tied for first" },
  { year: 1927, season: "1926-27", level: "claimed", coach: "Buck Magill", note: "Claimed by the school. 9-3 in the Philadelphia Catholic League" },
  { year: 1950, season: "1949-50", level: "city", coach: "Rev. John Birkenheuer", record: "18-4", note: "Captain Walt Sosnowski" },
  { year: 1951, season: "1950-51", level: "city", coach: "Rev. John Birkenheuer", record: "18-7", note: "Second straight. Captain Jim Quinn" },
  { year: 1954, season: "1953-54", level: "city", coach: "Rev. John Birkenheuer", record: "16-3", note: "City and county champions, with three All-State players" },
  { year: 1956, season: "1955-56", level: "claimed", coach: "Rev. John Birkenheuer", note: "Claimed by the school" },
  { year: 1958, season: "1957-58", level: "city", coach: "Jim Hagan", record: "20-5", note: "Mythical city champions: beat every city team" },
  { year: 2014, season: "2013-14", level: "state", coach: "Brendan Haley", record: "22-2", opponent: "St. Georges", score: "50-45", site: "Bob Carpenter Center", date: "2014-03-08",
    photos: [
      { src: "/photos/2014-state-champions.jpg", w: 1440, h: 758, alt: "The 2014 Salesianum team and coaches with the state championship trophy, medals around their necks, on the floor of the Bob Carpenter Center", caption: "State champions for the first time: the 2013-14 Sals at the Bob Carpenter Center, March 8, 2014. The school's own picture." },
    ] },
  { year: 2015, season: "2014-15", level: "state", coach: "Brendan Haley", record: "14-10", opponent: "Polytech", score: "52-45", date: "2015-03-14" },
  { year: 2023, season: "2022-23", level: "state", coach: "Taylor Trevisan", record: "17-7", opponent: "William Penn", score: "48-44", site: "Bob Carpenter Center", date: "2023-03-11" },
];

// Runs that ended one or two games short. The seven lost state finals are from the state association's list.
export const deepRuns = [
  { year: 1923, what: "Philadelphia Catholic League final", note: "Lost 22-21 to St. Joseph's Prep at Auditorium Hall in Wilmington. Lex Gillespie scored 15." },
  { year: 1937, what: "Philadelphia Catholic League final", note: "Lost the best of three series to La Salle: won 25-23, lost 19-18, lost 29-25 at the Palestra before 6,000." },
  { year: 1975, what: "State final", note: "Lost 83-48 to Cape Henlopen. The first state final in school history." },
  { year: 1983, what: "State final", note: "Lost 48-42 to Wilmington." },
  { year: 1991, what: "State final", note: "Lost 71-57 to Sanford." },
  { year: 1993, what: "State final", note: "Lost 79-69 to Glasgow, after Brandon Baffone's basket won the semifinal, the first high school game played at the Bob Carpenter Center." },
  { year: 2002, what: "State semifinal", note: "Lost 61-50 to Sanford at the University of Delaware." },
  { year: 2004, what: "State final", note: "Lost 59-54 to Middletown after a 21-4 season." },
  { year: 2013, what: "State semifinal", note: "Lost 60-40 to Sanford in Brendan Haley's first season." },
  { year: 2021, what: "State semifinal", note: "Lost 43-42 to Smyrna as the No. 2 seed." },
  { year: 2022, what: "State final", note: "Lost 79-43 to Tower Hill as the No. 1 seed." },
  { year: 2024, what: "State final", note: "Lost 56-53 to Dover, the third straight final." },
];

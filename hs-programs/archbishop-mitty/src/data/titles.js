// CHAMPIONSHIPS. 58 banners: 6 state, 18 NorCal, 34 Central Coast Section. Built by _work/make_titles.py.
// Years: the school's Achievements page. Scores: the section's own history page (CCS), the CIF finals table (NorCal and state),
// MaxPreps, Cal-Hi Sports and CBS (the 2012 state final). A title without a score: two sources print two different ones.
// League titles are not in this list: see leagueTitles below.
export const levels = [
  { key: "state", label: "State Champions", short: "State", plural: "state championships", one: "state championship" },
  { key: "norcal", label: "NorCal Champions", short: "NorCal", plural: "NorCal titles", one: "NorCal title" },
  { key: "section", label: "Central Coast Section Champions", short: "CCS", plural: "Central Coast Section titles", one: "Central Coast Section title" },
];

export const titles = [
  { year: 1985, season: "1984-85", level: "section", division: "Division I", opponent: "Wilcox", score: "46-40", date: "1985-03-02", coach: "Helen Gengras" },
  { year: 1987, season: "1986-87", level: "section", division: "Division I", opponent: "Gunderson", score: "53-43", site: "Santa Clara University", date: "1987-03-07", coach: "Helen Gengras" },
  { year: 1988, season: "1987-88", level: "section", division: "Division IV", opponent: "Terra Nova", score: "47-41", site: "Independence High", date: "1988-03-04", coach: "Helen Gengras" },
  { year: 1989, season: "1988-89", level: "section", division: "Division IV", opponent: "Westmont", score: "53-43", site: "Santa Clara High", date: "1989-03-04", coach: "Helen Gengras" },
  { year: 1990, season: "1989-90", level: "section", division: "Division IV", opponent: "St. Rose", score: "65-45", site: "Santa Clara High", date: "1990-03-03", coach: "Helen Gengras and Rob Karr" },
  { year: 1991, season: "1990-91", level: "section", division: "Division I", opponent: "Monta Vista", score: "51-50", site: "San Jose State", date: "1991-03-01", coach: "Helen Gengras and Rob Karr" },
  { year: 1993, season: "1992-93", level: "section", division: "Division IV", opponent: "Notre Dame (Salinas)", score: "58-51", site: "San Jose State", date: "1993-03-06", coach: "Sue Phillips" },
  { year: 1994, season: "1993-94", level: "norcal", division: "Division III", opponent: "Novato", score: "58-57", coach: "Sue Phillips" },
  { year: 1994, season: "1993-94", level: "section", division: "Division III", opponent: "Harbor", score: "61-55", site: "San Jose State", date: "1994-03-05", coach: "Sue Phillips" },
  { year: 1995, season: "1994-95", level: "state", division: "Division III", opponent: "Newbury Park", score: "64-56", coach: "Sue Phillips",
    photos: [{ src: "/photos/1995-state-champions.jpg", w: 692, h: 359, alt: "The 1994-95 team and coaches with medals and the CIF plaque, in black and white", caption: "The 1994-95 team, the first state champions of the program" }] },
  { year: 1995, season: "1994-95", level: "norcal", division: "Division III", opponent: "Novato", score: "65-42", coach: "Sue Phillips" },
  { year: 1995, season: "1994-95", level: "section", division: "Division III", opponent: "Burlingame", score: "71-26", site: "San Jose State", date: "1995-03-04", coach: "Sue Phillips" },
  { year: 1996, season: "1995-96", level: "norcal", division: "Division I", opponent: "Fairfield", score: "61-41", coach: "Sue Phillips" },
  { year: 1996, season: "1995-96", level: "section", division: "Division I", opponent: "Monta Vista", score: "63-45", site: "San Jose State", date: "1996-03-01", coach: "Sue Phillips" },
  { year: 1997, season: "1996-97", level: "section", division: "Division I", opponent: "Monta Vista", score: "52-47", site: "San Jose State", date: "1997-03-07", coach: "Sue Phillips" },
  { year: 1998, season: "1997-98", level: "section", division: "Division I", opponent: "Presentation", score: "59-43", site: "San Jose State", date: "1998-03-06", coach: "Sue Phillips" },
  { year: 1999, season: "1998-99", level: "state", division: "Division I", opponent: "Palisades", score: "49-48", coach: "Sue Phillips",
    photos: [{ src: "/photos/1999-state-champions.jpg", w: 690, h: 456, alt: "The 1998-99 team in gold uniforms with a trophy and a plaque", caption: "The 1998-99 team, 31-0 and state champions" }] },
  { year: 1999, season: "1998-99", level: "norcal", division: "Division I", opponent: "Berkeley", score: "61-53", coach: "Sue Phillips" },
  { year: 1999, season: "1998-99", level: "section", division: "Division I", opponent: "St. Ignatius", score: "65-37", site: "San Jose State", date: "1999-03-05", coach: "Sue Phillips" },
  { year: 2000, season: "1999-00", level: "section", division: "Division I", opponent: "St. Ignatius", score: "52-38", site: "San Jose State", date: "2000-03-03", coach: "Sue Phillips" },
  { year: 2001, season: "2000-01", level: "section", division: "Division I", opponent: "Aptos", score: "70-55", site: "San Jose State", coach: "Matt Haniger" },
  { year: 2003, season: "2002-03", level: "norcal", division: "Division I", opponent: "Laguna Creek", score: "76-55", coach: "Sue Phillips" },
  { year: 2003, season: "2002-03", level: "section", division: "Division I", opponent: "Salinas", score: "83-30", site: "Santa Clara University", date: "2003-03-07", coach: "Sue Phillips" },
  { year: 2004, season: "2003-04", level: "section", division: "Division II", opponent: "Aragon", score: "49-47", site: "San Jose State", date: "2004-03-05", coach: "Sue Phillips" },
  { year: 2005, season: "2004-05", level: "norcal", division: "Division II", opponent: "Carondelet", date: "2005-03-12", coach: "Sue Phillips", note: "Beat Carondelet" },
  { year: 2005, season: "2004-05", level: "section", division: "Division II", opponent: "Aragon", score: "56-44", site: "San Jose State", date: "2005-03-04", coach: "Sue Phillips" },
  { year: 2006, season: "2005-06", level: "section", division: "Division II", opponent: "Westmoor", score: "73-35", site: "Santa Clara University", date: "2006-03-03", coach: "Sue Phillips" },
  { year: 2007, season: "2006-07", level: "state", division: "Division II", opponent: "Brea Olinda", score: "54-49", site: "ARCO Arena, Sacramento", date: "2007-03-23", coach: "Sue Phillips",
    photos: [{ src: "/photos/2007-state-champions.jpg", w: 1000, h: 677, alt: "The 2006-07 team and coaches around the California shaped state trophy at center court of ARCO Arena", caption: "State champions at ARCO Arena, March 23, 2007, 54-49 over Brea Olinda" }] },
  { year: 2007, season: "2006-07", level: "norcal", division: "Division II", opponent: "Pinole Valley", score: "55-49", date: "2007-03-17", coach: "Sue Phillips" },
  { year: 2007, season: "2006-07", level: "section", division: "Division II", opponent: "Saint Francis", site: "Santa Clara University", date: "2007-03-02", coach: "Sue Phillips", note: "Beat Saint Francis" },
  { year: 2008, season: "2007-08", level: "state", division: "Division II", opponent: "Mira Costa", score: "59-49 (OT)", date: "2008-03-14", coach: "Sue Phillips" },
  { year: 2008, season: "2007-08", level: "norcal", division: "Division II", opponent: "St. Francis (Sacramento)", score: "51-41", site: "ARCO Arena, Sacramento", date: "2008-03-08", coach: "Sue Phillips",
    photos: [{ src: "/photos/2008-norcal-champions.jpg", w: 1300, h: 1040, alt: "The 2007-08 team and coaches with the Northern Regional plaque at center court of ARCO Arena", caption: "The 2007-08 team with the NorCal plaque at ARCO Arena, March 8, 2008. Six days later it won the state title" }] },
  { year: 2009, season: "2008-09", level: "section", division: "Division II", opponent: "Gunn", score: "56-40", site: "Santa Clara University", date: "2009-03-06", coach: "Sue Phillips" },
  { year: 2010, season: "2009-10", level: "section", division: "Division II", opponent: "Presentation", score: "53-37", site: "Santa Clara University", date: "2010-03-05", coach: "Sue Phillips" },
  { year: 2012, season: "2011-12", level: "state", division: "Division II", opponent: "J.W. North", score: "56-54", site: "Power Balance Pavilion, Sacramento", date: "2012-03-23", coach: "Sue Phillips",
    photos: [{ src: "/photos/2012-celebration.jpg", w: 490, h: 347, alt: "Players in white run together to celebrate on an arena floor, seen from behind", caption: "The Monarchs run together on the night of the state final, March 23, 2012" }] },
  { year: 2012, season: "2011-12", level: "norcal", division: "Division II", opponent: "St. Mary's (Stockton)", score: "53-51", date: "2012-03-17", coach: "Sue Phillips" },
  { year: 2012, season: "2011-12", level: "section", division: "Division II", opponent: "St. Ignatius", score: "49-48", site: "Santa Clara University", date: "2012-03-02", coach: "Sue Phillips" },
  { year: 2013, season: "2012-13", level: "section", division: "Open Division", opponent: "Saint Francis", score: "41-32", site: "Santa Clara University", date: "2013-03-02", coach: "Sue Phillips" },
  { year: 2014, season: "2013-14", level: "norcal", division: "Division II", opponent: "McNair", score: "57-54", date: "2014-03-22", coach: "Sue Phillips" },
  { year: 2015, season: "2014-15", level: "state", division: "Division II", opponent: "Mark Keppel", score: "53-31", site: "Haas Pavilion, Berkeley", date: "2015-03-28", coach: "Sue Phillips" },
  { year: 2015, season: "2014-15", level: "norcal", division: "Division II", opponent: "Dublin", score: "63-49", date: "2015-03-21", coach: "Sue Phillips" },
  { year: 2016, season: "2015-16", level: "section", division: "Open Division", opponent: "Pinewood", score: "79-60", date: "2016-03-04", coach: "Sue Phillips" },
  { year: 2017, season: "2016-17", level: "norcal", division: "Open Division", opponent: "Cardinal Newman", score: "78-54", date: "2017-03-18", coach: "Sue Phillips" },
  { year: 2017, season: "2016-17", level: "section", division: "Open Division", opponent: "Pinewood", score: "65-57", date: "2017-03-03", coach: "Sue Phillips" },
  { year: 2018, season: "2017-18", level: "section", division: "Open Division", opponent: "Pinewood", score: "76-62", date: "2018-03-02", coach: "Sue Phillips" },
  { year: 2019, season: "2018-19", level: "section", division: "Open Division", opponent: "Pinewood", score: "72-51", site: "Santa Clara University", date: "2019-02-22", coach: "Sue Phillips",
    photos: [{ src: "/photos/2019-ccs-champions.jpg", w: 641, h: 457, alt: "Players crowd around the section trophy in a locker room, biting their medals and holding up four fingers", caption: "Four fingers for four CCS Open Division titles in a row, February 22, 2019" }] },
  { year: 2020, season: "2019-20", level: "norcal", division: "Open Division", opponent: "St. Joseph Notre Dame", score: "69-53", date: "2020-03-10", coach: "Sue Phillips" },
  { year: 2020, season: "2019-20", level: "section", division: "Open Division", opponent: "Pinewood", score: "76-44", date: "2020-02-28", coach: "Sue Phillips",
    photos: [{ src: "/photos/2020-ccs-champions.jpg", w: 641, h: 364, alt: "The team in two rows with the section trophy and the filled in bracket", caption: "CCS Open Division champions, February 28, 2020, with the finished bracket" }] },
  { year: 2022, season: "2021-22", level: "norcal", division: "Open Division", opponent: "Carondelet", score: "72-63", date: "2022-03-08", coach: "Sue Phillips" },
  { year: 2022, season: "2021-22", level: "section", division: "Open Division", opponent: "Pinewood", score: "66-54", date: "2022-02-25", coach: "Sue Phillips" },
  { year: 2023, season: "2022-23", level: "norcal", division: "Open Division", opponent: "Salesian", score: "86-49", site: "Fien Gymnasium", date: "2023-03-07", coach: "Sue Phillips" },
  { year: 2023, season: "2022-23", level: "section", division: "Open Division", opponent: "Pinewood", score: "74-51", site: "Santa Clara University", date: "2023-02-24", coach: "Sue Phillips",
    photos: [{ src: "/photos/2023-ccs-champions.jpg", w: 500, h: 667, alt: "The team in two rows with the section trophy at Santa Clara University", caption: "CCS Open Division champions at Santa Clara University, February 24, 2023, 74-51 over Pinewood" }] },
  { year: 2024, season: "2023-24", level: "norcal", division: "Open Division", opponent: "Clovis West", score: "71-34", site: "Fien Gymnasium", date: "2024-03-05", coach: "Sue Phillips",
    photos: [{ src: "/photos/2024-norcal-champions.jpg", w: 500, h: 370, alt: "The team and coaches with the NorCal plaque in the home gym, the scoreboard at 71 to 34 and posters of alumni on the wall", caption: "NorCal Open Division champions on the home floor, March 5, 2024. Kerri Walsh Jennings '96 and Danielle Robinson '07 look on from the wall" }] },
  { year: 2024, season: "2023-24", level: "section", division: "Open Division", opponent: "St. Ignatius", score: "84-44", site: "Santa Clara University", date: "2024-02-23", coach: "Sue Phillips",
    photos: [{ src: "/photos/2024-ccs-champions.jpg", w: 500, h: 323, alt: "The team and coaches with the section trophy at Santa Clara University, the scoreboard at 84 to 44", caption: "CCS Open Division champions at Santa Clara University, February 23, 2024, 84-44 over St. Ignatius" }] },
  { year: 2025, season: "2024-25", level: "norcal", division: "Open Division", opponent: "Clovis West", score: "64-60", site: "Fien Gymnasium", date: "2025-03-11", coach: "Sue Phillips" },
  { year: 2025, season: "2024-25", level: "section", division: "Open Division", opponent: "Pinewood", score: "59-51", site: "Santa Clara University", date: "2025-02-28", coach: "Sue Phillips",
    photos: [{ src: "/photos/2025-ccs-champions.jpg", w: 500, h: 375, alt: "The team and coaches with the section trophy under a basket at Santa Clara University", caption: "CCS Open Division champions at Santa Clara University, February 28, 2025, 59-51 over Pinewood" }] },
  { year: 2026, season: "2025-26", level: "norcal", division: "Open Division", opponent: "Clovis West", score: "71-42", date: "2026-03-10", coach: "Sue Phillips" },
  { year: 2026, season: "2025-26", level: "section", division: "Open Division", opponent: "Archbishop Riordan", score: "90-31", site: "University of San Francisco", date: "2026-02-27", coach: "Sue Phillips",
    photos: [{ src: "/photos/2026-ccs-champions.jpg", w: 1400, h: 1065, alt: "The team, coaches and staff around the section trophy on an arena floor, every one of them with a finger up, the scoreboard above them at 90 to 31", caption: "Section title No. 34. The Monarchs with the CCS Open Division trophy at the University of San Francisco, February 27, 2026, after a 90-31 win over Archbishop Riordan", who: ["Zion Patterson", "Tee McCarthy", "Megan Liu"] }] },
];

// LEAGUE TITLES as the school's Achievements page lists them, newest first. No count on the site: the school and the league
// do not agree on 2021, and the league's records book names co-champions in the years under shared.
export const leagueTitles = [
  { league: "WCAL", name: "West Catholic Athletic League", years: [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2013, 2012, 2011, 2010, 2006, 2005, 2004, 2003], shared: [2015, 2013, 2012, 2011, 2006, 2005, 2004] },
  { league: "BVAL", name: "Blossom Valley Athletic League", years: [2002, 2001, 2000, 1999, 1998, 1997, 1996, 1995, 1994], shared: [] },
  { league: "DAAL", name: "", years: [1993], shared: [] },
  { league: "WVAL", name: "West Valley Athletic League", years: [1991, 1990, 1989, 1988, 1987, 1986, 1985], shared: [] },
  { league: "GPSL", name: "", years: [1980], shared: [] },
];
export const leagueNote = "League years per the school. The league's own records book names no champion for 2021 and co-champions in the years marked shared.";

// The 2017-18 team: the school's own listing, in one small line on the Championships page and nowhere else.
export const schoolListing = "The school's list of champions also names the 2017-18 team, 29-1, as national champions.";

// Every state final is in playoffs.js. What one source says about them, and the year the final was not played.
export const stateFinalsLine = "The Monarchs have played in 17 state finals, a California record, per Cal-Hi Sports.";
export const stateFinalsNote = "Every state final on record. Seventeen is the California record for a women's program, per Cal-Hi Sports, March 15, 2026. Mitty had also qualified in 2020, when the final was canceled.";

export const deepRuns = [];

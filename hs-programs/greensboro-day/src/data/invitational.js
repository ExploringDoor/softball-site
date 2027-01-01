// THE HOLIDAY INVITATIONAL: every final the Bengals have played in Greensboro's December tournament.
// Written by _work/convert.py from research/data.json (titles of level "tournament", runnerUps, records.streaks).
// These are tournament wins, not championships. Scores are Greensboro Day first. year is the December it was played.
// Names: the tournament's own results page and the school's posts call it the Little Four through 2013 (the Pizza Hut
// Invitational in 2011), the HAECO Invitational from 2014 and the AAR Invitational from 2025.
export const invitational = {
  intro: "Greensboro's holiday tournament began as the Little Four, for the city's public high schools. Greensboro Day first played in it in December 1987 and won it that year in overtime. It has since been the Pizza Hut Invitational, the HAECO Invitational and, from 2025, the AAR Invitational.",
  // The school printed 21 wins on November 16, 2026. The December 30, 2026 final makes 22, which matches the tournament's results page.
  countNote: "The school printed 21 invitational wins on November 16, 2026. The final of December 30, 2026 makes 22, the number on the tournament's own results page. They are tournament wins and are not counted with the state and conference championships.",
  place2026: "Greensboro Coliseum Special Events Center",
  facts: [
    { value: "7", label: "in a row, 2011 to 2017", note: "A tournament record, per the tournament notes of December 8, 2026" },
    { value: "23", label: "straight wins in the event", note: "From the 2011 tournament to the 2018 final, per the same notes" },
    { value: "11", label: "finals against Dudley", note: "The most common opponent, from 1987 to 2026" },
  ],
  allTournament: [
    { year: 2026, names: ["Nick Cannon"], note: "as a freshman" },
    { year: 2025, names: ["Marty Giant", "Grant Duggins"] },
    { year: 2022, names: ["Joe Bachman", "Jordan Moody"] },
  ],
  mvpNote: "MVPs from the tournament's results page. It spells two names two ways (JP Moorman in 2015 and 2016, Javan Mitchell in 2007): the spelling here follows the school's. KJ Garland (2000, 2002), JP Moorman (2015, 2016) and Jaydon Young (2021, 2022) each won it twice. Since 2025 the award has been the Jim Betts MVP Trophy. No tournament was played in December 2020.",
  source: "The tournament's results page (aarinvitational.com), its pre-tournament notes of December 8, 2026 and GreensboroSports.com.",
  finals: [
    { year: 2026, season: "2026-27", name: "AAR Invitational", opp: "Dudley", us: 73, them: 38, mvp: "Grant Duggins" },
    { year: 2025, season: "2025-26", name: "AAR Invitational", opp: "Wesleyan Christian Academy", us: 72, them: 43, mvp: "Micah Gunter" },
    { year: 2024, season: "2024-25", name: "HAECO Invitational", opp: "Smith", us: 56, them: 42, mvp: "Addison Newkirk" },
    { year: 2022, season: "2022-23", name: "HAECO Invitational", opp: "Smith", us: 64, them: 50, mvp: "Jaydon Young" },
    { year: 2021, season: "2021-22", name: "HAECO Invitational", opp: "Grimsley", us: 64, them: 49, mvp: "Jaydon Young" },
    { year: 2019, season: "2019-20", name: "HAECO Invitational", opp: "Smith", us: 62, them: 57, mvp: "Brock Williams" },
    { year: 2018, season: "2018-19", name: "HAECO Invitational", opp: "Northwest Guilford", us: 67, them: 68, ot: 1 },
    { year: 2017, season: "2017-18", name: "HAECO Invitational", opp: "Smith", us: 73, them: 49, mvp: "John Newman" },
    { year: 2016, season: "2016-17", name: "HAECO Invitational", opp: "Northwest Guilford", us: 54, them: 36, mvp: "JP Moorman" },
    { year: 2015, season: "2015-16", name: "HAECO Invitational", opp: "Northwest Guilford", us: 81, them: 60, mvp: "JP Moorman" },
    { year: 2014, season: "2014-15", name: "HAECO Invitational", opp: "Northwest Guilford", us: 67, them: 50, mvp: "Peter Agba" },
    { year: 2013, season: "2013-14", name: "Little Four", opp: "Page", us: 53, them: 51, ot: 1, mvp: "Darius Moore" },
    { year: 2012, season: "2012-13", name: "Little Four", opp: "Page", us: 66, them: 52, mvp: "Reggie Dillard" },
    { year: 2011, season: "2011-12", name: "Pizza Hut Invitational", opp: "Northeast Guilford", us: 55, them: 50, mvp: "Jalen Ross" },
    { year: 2008, season: "2008-09", name: "Little Four", opp: "Ragsdale", us: 57, them: 42, mvp: "Jay Lewis" },
    { year: 2007, season: "2007-08", name: "Little Four", opp: "Dudley", us: 51, them: 46, mvp: "Javan Mitchell" },
    { year: 2006, season: "2006-07", name: "Little Four", opp: "Dudley", us: 68, them: 63, mvp: "Johnny Thomas" },
    { year: 2005, season: "2005-06", name: "Little Four", opp: "Dudley", us: 70, them: 54, mvp: "Alan Fox" },
    { year: 2002, season: "2002-03", name: "Little Four", opp: "Smith", us: 39, them: 33, mvp: "KJ Garland" },
    { year: 2001, season: "2001-02", name: "Little Four", opp: "Dudley", us: 34, them: 57 },
    { year: 2000, season: "2000-01", name: "Little Four", opp: "Dudley", us: 55, them: 49, mvp: "KJ Garland" },
    { year: 1998, season: "1998-99", name: "Little Four", opp: "Dudley", us: 69, them: 50, mvp: "Brent Halsch" },
    { year: 1996, season: "1996-97", name: "Little Four", opp: "Dudley", us: 35, them: 49 },
    { year: 1994, season: "1994-95", name: "Little Four", opp: "Smith", us: 61, them: 66 },
    { year: 1993, season: "1993-94", name: "Little Four", opp: "Dudley", us: 83, them: 80, mvp: "Julian London" },
    { year: 1992, season: "1992-93", name: "Little Four", opp: "Dudley", us: 63, them: 66, ot: 1, per: "Per the tournament notes of December 8, 2026. Its results page lists another final for 1992" },
    { year: 1987, season: "1987-88", name: "Little Four", opp: "Dudley", us: 57, them: 55, ot: 1, mvp: "Thomas Roberts" },
  ],
};

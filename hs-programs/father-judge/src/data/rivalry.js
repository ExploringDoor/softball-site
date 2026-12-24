// PLAYOFF HEAD TO HEAD: every Catholic League playoff game Father Judge has played, by opponent.
// 1958 through 2019 from Ted Silary's list of every league playoff score (none listed for 2020 to 2022),
// plus the 2024, 2025 and 2026 playoffs from the game lists. Schools are named as they were at the time.
// w, l: record in those games. first: year of the first playoff meeting.

export const playoffTotal = { w: 44, l: 52 };

export const series = [
  { opp: "St. James", w: 2, l: 1, first: 1958, meetings: [{ year: 1960, us: 47, them: 56, round: "Semifinal" }, { year: 1959, us: 61, them: 60, round: "Semifinal" }, { year: 1958, us: 68, them: 66, round: "Semifinal", ot: "2OT" }] },
  { opp: "Bishop Neumann", w: 1, l: 1, first: 1958, meetings: [{ year: 1966, us: 58, them: 47, round: "Semifinal" }, { year: 1958, us: 59, them: 67, round: "Final" }] },
  { opp: "West Catholic", w: 1, l: 1, first: 1959, meetings: [{ year: 1968, us: 64, them: 52, round: "Semifinal" }, { year: 1959, us: 58, them: 59, round: "Final" }] },
  { opp: "St. Thomas More", w: 0, l: 2, first: 1961, meetings: [{ year: 1966, us: 47, them: 62, round: "Final" }, { year: 1961, us: 43, them: 55, round: "Semifinal" }] },
  { opp: "Monsignor Bonner", w: 0, l: 2, first: 1965, meetings: [{ year: 1983, us: 53, them: 73, round: "Final" }, { year: 1965, us: 61, them: 68, round: "First round" }] },
  { opp: "North Catholic", w: 4, l: 7, first: 1967, rival: true, order: 2, name: "The old neighbor", note: "Red went into the school colors in 1954 for the brotherhood with North Catholic. North closed in 2010 and about 150 of its students enrolled at Judge.", meetings: [
      { year: 2010, us: 64, them: 66, round: "First round" },
      { year: 2005, us: 60, them: 48, round: "Play in game" },
      { year: 1998, us: 72, them: 47, round: "Quarterfinal" },
      { year: 1994, us: 55, them: 69, round: "Semifinal" },
      { year: 1993, us: 63, them: 75, round: "Semifinal", ot: "OT" },
      { year: 1988, us: 42, them: 43, round: "Semifinal" },
      { year: 1982, us: 54, them: 50, round: "Quarterfinal" },
      { year: 1973, us: 59, them: 44, round: "Semifinal" },
      { year: 1972, us: 53, them: 70, round: "Quarterfinal" },
      { year: 1969, us: 51, them: 55, round: "Quarterfinal" },
      { year: 1967, us: 57, them: 60, round: "Semifinal" },
    ] },
  { opp: "La Salle", w: 5, l: 10, first: 1968, meetings: [{ year: 2012, us: 41, them: 59, round: "First round" }, { year: 2008, us: 46, them: 54, round: "Play in game" }, { year: 2007, us: 51, them: 56, round: "Play in game" }, { year: 1995, us: 45, them: 43, round: "Quarterfinal" }, { year: 1994, us: 60, them: 50, round: "Quarterfinal" }, { year: 1991, us: 32, them: 50, round: "Quarterfinal" }, { year: 1990, us: 45, them: 53, round: "Semifinal" }, { year: 1989, us: 58, them: 67, round: "Quarterfinal" }, { year: 1985, us: 48, them: 57, round: "Semifinal" }, { year: 1984, us: 47, them: 59, round: "Quarterfinal" }, { year: 1981, us: 47, them: 52, round: "Semifinal" }, { year: 1979, us: 48, them: 34, round: "Quarterfinal" }, { year: 1975, us: 61, them: 56, round: "Semifinal" }, { year: 1974, us: 60, them: 69, round: "Quarterfinal" }, { year: 1968, us: 50, them: 46, round: "Quarterfinal" }] },
  { opp: "Cardinal O'Hara", w: 1, l: 1, first: 1968, meetings: [{ year: 1998, us: 62, them: 48, round: "Final" }, { year: 1968, us: 52, them: 53, round: "Final", ot: "OT" }] },
  { opp: "Cardinal Dougherty", w: 3, l: 7, first: 1970, meetings: [{ year: 2001, us: 41, them: 47, round: "Quarterfinal" }, { year: 1996, us: 39, them: 43, round: "Quarterfinal" }, { year: 1992, us: 43, them: 46, round: "Semifinal" }, { year: 1986, us: 45, them: 58, round: "Quarterfinal" }, { year: 1977, us: 55, them: 46, round: "Semifinal" }, { year: 1976, us: 43, them: 67, round: "Quarterfinal" }, { year: 1975, us: 64, them: 59, round: "Quarterfinal" }, { year: 1972, us: 64, them: 39, round: "Play in game" }, { year: 1971, us: 65, them: 66, round: "Quarterfinal", ot: "OT" }, { year: 1970, us: 46, them: 58, round: "Quarterfinal" }] },
  { opp: "Bishop Kenrick", w: 6, l: 1, first: 1973, meetings: [{ year: 1990, us: 50, them: 49, round: "Quarterfinal" }, { year: 1985, us: 49, them: 44, round: "Quarterfinal" }, { year: 1983, us: 55, them: 43, round: "Semifinal" }, { year: 1982, us: 36, them: 34, round: "Semifinal" }, { year: 1980, us: 42, them: 45, round: "Semifinal" }, { year: 1978, us: 49, them: 35, round: "Quarterfinal" }, { year: 1973, us: 50, them: 40, round: "Quarterfinal" }] },
  { opp: "Roman Catholic", w: 4, l: 6, first: 1973, rival: true, order: 1, name: "The title fight", note: "Five league finals (1973, 1975, 1978, 1982, 2025), plus the 2025 state final, which Judge won 71-60 in Hershey. The Crusaders beat Roman three times in 2024-25 and twice more in 2025-26.", meetings: [
      { year: 2026, us: 54, them: 45, round: "Quarterfinal" },
      { year: 2025, us: 41, them: 34, round: "Final" },
      { year: 2024, us: 57, them: 65, round: "Semifinal" },
      { year: 2011, us: 57, them: 63, round: "Quarterfinal" },
      { year: 1999, us: 44, them: 48, round: "Semifinal" },
      { year: 1998, us: 57, them: 48, round: "Semifinal" },
      { year: 1982, us: 41, them: 47, round: "Final", ot: "OT" },
      { year: 1978, us: 49, them: 61, round: "Final" },
      { year: 1975, us: 48, them: 46, round: "Final" },
      { year: 1973, us: 30, them: 40, round: "Final" },
    ] },
  { opp: "Archbishop Wood", w: 6, l: 2, first: 1977, meetings: [{ year: 2026, us: 52, them: 46, round: "Semifinal" }, { year: 2024, us: 78, them: 71, round: "Quarterfinal" }, { year: 2016, us: 42, them: 64, round: "First round" }, { year: 2005, us: 31, them: 44, round: "Quarterfinal" }, { year: 1999, us: 51, them: 48, round: "Quarterfinal" }, { year: 1992, us: 79, them: 60, round: "Quarterfinal" }, { year: 1981, us: 64, them: 47, round: "Quarterfinal" }, { year: 1977, us: 69, them: 58, round: "Quarterfinal" }] },
  { opp: "Archbishop Carroll", w: 1, l: 3, first: 1977, meetings: [{ year: 2019, us: 42, them: 53, round: "First round" }, { year: 1997, us: 32, them: 64, round: "Semifinal" }, { year: 1995, us: 39, them: 68, round: "Semifinal" }, { year: 1977, us: 56, them: 53, round: "Final" }] },
  { opp: "Archbishop Ryan", w: 3, l: 5, first: 1978, rival: true, order: 0, name: "The Northeast rivalry", note: "Father Judge and Archbishop Ryan sit a few miles apart in Northeast Philadelphia. These are their Catholic League playoff meetings. In the regular season Judge won 79-59 in 2025 and 74-64 in 2026 after Ryan took the two before that.", meetings: [
      { year: 2017, us: 58, them: 68, round: "Quarterfinal" },
      { year: 2006, us: 26, them: 39, round: "Quarterfinal" },
      { year: 2003, us: 50, them: 61, round: "Play in game" },
      { year: 2002, us: 61, them: 71, round: "Quarterfinal", ot: "OT" },
      { year: 1993, us: 53, them: 39, round: "Quarterfinal" },
      { year: 1980, us: 57, them: 54, round: "Quarterfinal" },
      { year: 1979, us: 51, them: 57, round: "Semifinal" },
      { year: 1978, us: 44, them: 42, round: "Semifinal" },
    ] },
  { opp: "Bishop McDevitt", w: 3, l: 2, first: 1983, meetings: [{ year: 2014, us: 40, them: 51, round: "Play in game" }, { year: 2013, us: 46, them: 56, round: "First round" }, { year: 1997, us: 71, them: 60, round: "Quarterfinal" }, { year: 1988, us: 52, them: 51, round: "Quarterfinal" }, { year: 1983, us: 59, them: 40, round: "Quarterfinal" }] },
  { opp: "Bonner-Prendergast", w: 1, l: 0, first: 2015, meetings: [{ year: 2015, us: 64, them: 49, round: "First round" }] },
  { opp: "Neumann-Goretti", w: 2, l: 1, first: 2015, meetings: [{ year: 2026, us: 55, them: 52, round: "Final" }, { year: 2025, us: 91, them: 77, round: "Quarterfinal" }, { year: 2015, us: 57, them: 88, round: "Quarterfinal" }] },
  { opp: "St. Joseph's Prep", w: 1, l: 0, first: 2025, meetings: [{ year: 2025, us: 89, them: 61, round: "Semifinal" }] },
];

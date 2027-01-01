// PROGRAM HISTORY: the timeline on the History page. Facts from research/data.json (timeline, moments, titles,
// identity) and the league games in seasons.js. The two home floor records are counted from those games.

export const historyIntro = "Basketball at the Mount goes back to a coach hired in 1910 and a Catholic Series title in 1920. Since the Baltimore Catholic League began in 1971, the Gaels have played in 20 of its tournament finals and won nine.";

export const eras = [
  { years: "1876 to 1946", title: "Irvington", text: [
      "Mount Saint Joseph, on Frederick Avenue in the Irvington neighborhood of southwest Baltimore, was dedicated on Thanksgiving Day in 1876. The school hired a basketball coach in 1910, and the first Catholic Series championship on record came in 1919-20.",
      "Seven Catholic Series titles followed the first one through 1947, three of them shared. The Sun called those early teams the Josephites.",
    ], points: [
      { year: 1876, text: "The school is dedicated on Thanksgiving Day." },
      { year: 1910, text: "The school hires a basketball coach." },
      { year: "1919-20", text: "First Catholic Series championship on record." },
      { year: "1943 to 1945", text: "Three Catholic Series titles in a row, two of them shared with Loyola." },
    ], photo: { src: "/photos/history/campus-tower.jpg", title: "The campus tower", w: 900, h: 1200, alt: "The tower on the Mount Saint Joseph campus against the clouds", caption: "The tower on the Mount Saint Joseph campus, October 22, 2016",
      from: "commons", author: "Mafarkafut", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", url: "https://commons.wikimedia.org/wiki/File:Mount_Saint_Joseph_High_School_Tower.jpg" } },
  { years: "1947 to 1971", title: "City champions", text: [
      "The 1946-47 team won the Catholic Series and the MSA A Conference, the city title of its day, beating Patterson Park two games to one. Two more MSA titles came in a row in 1953 and 1954, and the Mount finished first in the Catholic League ten times between 1951 and 1971.",
      "Memorial Gymnasium was dedicated in 1954. Maryland Governor Theodore McKeldin made the first basket in it, on his fourth try.",
      "Danny Witt scored 51 against Carver in 1966. The 1966-67 team went 20-5, and the 1970-71 team went 24-2 and swept Carver for the fourth MSA A Conference title.",
    ], points: [
      { year: "1946-47", text: "First MSA A Conference title." },
      { year: "1952-53 and 1953-54", text: "MSA A Conference titles two years in a row." },
      { year: 1954, text: "Memorial Gymnasium is dedicated." },
      { year: "Jan. 28, 1966", text: "Danny Witt scores 51 in an 84-53 win over Carver." },
      { year: "1970-71", text: "24-2, first in the Catholic League at 8-0 and a fourth MSA A Conference title." },
  ]},
  { years: "1971 to 1992", title: "A charter member", text: [
      "The Baltimore Catholic League was formed on May 11, 1971 with Mount Saint Joseph as a charter member. Gene Nieberlein's 1975-76 team went 29-4 and 9-1 in the league, and lost the regular season playoff to Loyola by three points in overtime.",
      "Pat Maggio, who had been Nieberlein's assistant, coached the next 13 seasons and reached the BCL Tournament final in 1980 and 1982. The 1975 yearbook called the team the Moundmen.",
    ], points: [
      { year: "May 11, 1971", text: "The Baltimore Catholic League is formed." },
      { year: "1975-76", text: "29-4 under Gene Nieberlein." },
      { year: "1979-80", text: "Pat Maggio begins 13 seasons as head coach." },
      { year: "March 7, 1982", text: "Rob Nieberlein scores 31 in the BCL Tournament final." },
  ]},
  { years: "1992 to 2013", title: "Pat Clatchey comes home", text: [
      "Pat Clatchey, class of 1980, became head coach of his own school in 1992 at age 29. In 2002-03 his team won the BCL regular season, the first BCL Tournament title in school history and the MIAA A Conference, all in one season.",
      "The 2005-06 team went 38-1, which the league lists as the state record for wins, and finished No. 8 in USA Today. From January 2002 to December 2006 the Gaels won 33 straight home games in league play, a league record. In BCL games at home from 1971-72 through 2012-13, the last season before the Smith Center, they went 170-88.",
    ], points: [
      { year: "1992-93", text: "Pat Clatchey's first season." },
      { year: "2002-03", text: "BCL regular season, BCL Tournament and MIAA A Conference champions." },
      { year: "2005-06", text: "38-1." },
      { year: "2011-12 and 2012-13", text: "The first two of three straight BCL Tournament titles." },
  ]},
  { years: "2013 to today", title: "The Smith Center", text: [
      "The Smith Center opened in October 2013: about 60,000 square feet with a three court gymnasium, joined to the older gym. Vincent Smith, class of 1982, named it for his parents and for his wrestling coach, Allen Smith. The first BCL game in it was a win over Archbishop Spalding on December 2, 2013, and the Gaels went 67-19 in league games at home from 2013-14 through 2025-26.",
      "The 2016-17 team, with Jalen Smith and Darryl Morsell, went 37-4 and won both the BCL Tournament and the MIAA A Conference. Phoenix made Smith the No. 10 pick of the 2020 NBA Draft. The 2022-23 team matched the 38 wins of 2005-06, and Clatchey won his 800th game in December 2023.",
    ], points: [
      { year: "October 2013", text: "The Smith Center opens." },
      { year: "2013-14", text: "A third straight BCL Tournament title, 72-69 in overtime over Calvert Hall, and the MIAA A Conference." },
      { year: "2016-17", text: "37-4 with the BCL Tournament and MIAA A titles." },
      { year: "2019-20", text: "MIAA A champions." },
      { year: "Nov. 18, 2020", text: "Jalen Smith is drafted No. 10 by Phoenix." },
      { year: "2021-22", text: "BCL Tournament and MIAA A champions." },
      { year: "December 2022", text: "56-55 over No. 1 Montverde in a semifinal of the Iolani Classic in Hawaii." },
      { year: "2022-23", text: "38-4 with the BCL regular season and tournament titles." },
      { year: "2023-24", text: "BCL regular season and MIAA A champions." },
      { year: "2025-26", text: "31-8. BJ Ranson is the BCL Player of the Year." },
      { year: "2026-27", text: "A 15-0 start, through a win over Mount Carmel at the overtime horn on December 23." },
  ]},
];

// The one program total a source prints: the Baltimore Catholic League record book's line for the league era.
// The site's own sum of every known season is shown in small type next to it, never as the big number.
export const eraRecord = { w: 1208, l: 550, from: "1971-72", through: "2025-26", by: "the Baltimore Catholic League record book" };

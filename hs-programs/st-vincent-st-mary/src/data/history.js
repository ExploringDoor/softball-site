// PROGRAM HISTORY. Facts from research/data.json (timeline, moments, seasons, titles), each with its
// source there. Photos of arenas are Wikimedia Commons pictures of the buildings, not of these games,
// and the captions say so.

const CC4 = "https://creativecommons.org/licenses/by-sa/4.0/";
export const historyIntro = "Two Akron schools, one program since 1972, and more state championships than any boys team in Ohio.";

export const eras = [
  { years: "1897 to 1971", title: "Two schools", text: [
      "St. Mary High School opened in Akron in 1897 and St. Vincent High School in 1906. St. Mary won the first banner: the 1929 Class B state title under coach Leo Engler, with wins over Stryker, 22-15, and Bluffton, 28-26.",
      "St. Vincent reached the Class A state tournament in 1938 and the state semifinal in 1949 under Edward Wentz. Records for the other seasons of both schools have not been found.",
    ], points: [
      { year: 1929, text: "St. Mary wins the Class B state title." },
      { year: 1938, text: "St. Vincent reaches the Class A state tournament." },
      { year: 1946, text: "Tony Laterza of St. Vincent is named All-Ohio." },
      { year: 1949, text: "St. Vincent reaches the Class A state semifinal and loses 65-51 to Toledo Central." },
    ],
    photo: { src: "/photos/school-building.jpg", w: 1200, h: 730, alt: "The brick front of St. Vincent-St. Mary High School with its green roof line", caption: "St. Vincent-St. Mary High School, June 2024", from: "commons", author: "SilentMatt Psychedelic", license: "CC BY-SA 4.0", licenseUrl: CC4, url: "https://commons.wikimedia.org/wiki/File:St_V_St_M_6-22-24_thumbnail_IMG_0701.jpg" } },
  { years: "1972 to 1997", title: "One school, and a first title together", text: [
      "The two schools became St. Vincent-St. Mary in 1972 and kept St. Vincent's name, the Fighting Irish. Steve Stanford averaged 21.2 points in the first season. The first district title of the merged school came in 1976.",
      "Under Joe Suboticki the Irish went to the state tournament three times in five years. Curtis Wilson, Jerome Lane and Frank Stams took them to a first semifinal in 1983. A year later they beat McNicholas 65-36 and Wheelersburg 75-71 for the Class AA title, with 20 rebounds from Lane in the final.",
      "Three straight district titles followed from 1990 to 1992, and in 1994-95 Joe Burdon made 71 threes in 21 games and scored 42 in one night.",
    ], points: [
      { year: 1972, text: "St. Vincent and St. Mary merge." },
      { year: 1976, text: "First district title of the merged school." },
      { year: 1983, text: "First regional title and first state semifinal." },
      { year: 1984, text: "State champions, Class AA, 23-4." },
      { year: 1985, text: "Jerome Lane is a McDonald's All-American." },
      { year: 1987, text: "A third state trip in five years ends 77-75 against Dayton Jefferson." },
    ] },
  { years: "1998 to 2003", title: "Three state titles and a national one", text: [
      "Keith Dambrot became head coach in 1998 and went 69-10 in three seasons. The 1999-2000 team finished 27-0 with a freshman class that included LeBron James and Dru Joyce III, and the 2000-01 team won the Division III title again.",
      "Dru Joyce took over in 2001. His first team lost the Division II final to Roger Bacon in front of 18,375. His second beat top ranked Oak Hill Academy 65-45 on ESPN2, won on the UCLA floor in Los Angeles, and beat Archbishop Alter 40-36 for the state title. USA Today named the Irish national champions.",
    ], points: [
      { year: "March 25, 2000", text: "27-0 and state champions, 73-55 over Greeneview." },
      { year: "March 24, 2001", text: "State champions again, 63-53 over Miami East." },
      { year: "Dec. 12, 2002", text: "65-45 over No. 1 Oak Hill Academy at Cleveland State, in front of 11,523 and on ESPN2." },
      { year: "Feb. 24, 2003", text: "No. 23 is retired after a 90-43 win over Firestone at Rhodes Arena." },
      { year: "March 22, 2003", text: "State champions and USA Today national champions, 25-1." },
    ],
    photo: { src: "/photos/schottenstein-center.jpg", w: 1200, h: 900, alt: "The Schottenstein Center in Columbus seen from across the river", caption: "The Schottenstein Center in Columbus, home of Value City Arena, where the 2001, 2002 and 2003 state finals were played", from: "commons", author: "JonRidinger", license: "CC BY-SA 4.0", licenseUrl: CC4, url: "https://commons.wikimedia.org/wiki/File:Schottenstein_Center.jpg" } },
  { years: "2004 to 2015", title: "Back to the top, and a new floor", text: [
      "The Irish won district titles in 2004, 2005 and 2006 and went back to the state semifinal in 2006. In 2009 Daylen Harrison played all 32 minutes of the final and scored 21 in a 59-53 win over Thurgood Marshall. The 2011 team was 11-9 in the regular season, was not ranked, and won the title anyway.",
      "The gym reopened on December 14, 2013 as LeBron James Arena, with a 94 by 50 floor and 1,831 seats. The 2014-15 team did not lose until the regional final.",
    ], points: [
      { year: 2009, text: "State champions, Division II, 23-4." },
      { year: 2011, text: "State champions after an 11-9 regular season." },
      { year: 2013, text: "State final, lost 55-52 to Bishop Watterson. LeBron James Arena opens in December." },
      { year: 2015, text: "No. 1 in the final state poll." },
    ] },
  { years: "2016 to 2022", title: "The state record", text: [
      "From 2016 to 2022 the Irish reached the state tournament every year it was played. Jayvon Graves won the 2017 semifinal with a steal and the last shot, then scored 25 of the 45 points in the final. The 2018 title was the eighth for St. Vincent-St. Mary, more than any Ohio school had won.",
      "They played the Division I final in 2019. Malaki Branham scored 37 in the 2021 final and was named Ohio Mr. Basketball, and the 2022 team beat Gilmour Academy 63-35 for the tenth OHSAA title. That July the school named the court for Dru Joyce.",
    ], points: [
      { year: 2016, text: "State final, lost 76-72 to John Glenn." },
      { year: 2017, text: "State champions, 45-30 over Wauseon." },
      { year: 2018, text: "State champions. The eighth title for St. Vincent-St. Mary is the state record." },
      { year: 2019, text: "Division I state final, lost 52-44 to Archbishop Moeller." },
      { year: 2021, text: "State champions. Malaki Branham is Ohio Mr. Basketball, the fourth such award for the school." },
      { year: 2022, text: "A tenth OHSAA title. The court is named for Dru Joyce." },
    ],
    photo: { src: "/photos/ud-arena.jpg", w: 1200, h: 900, alt: "A full University of Dayton Arena seen from the upper seats during a college game", caption: "UD Arena in Dayton, where the 2022 final was played. The picture is from a college game, not from that night", from: "commons", author: "Viperstick", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:UD_Arena.jpg" } },
  { years: "2023 to today", title: "Five hundred", text: [
      "The Irish now play in Division III. DeCarlo Prince passed 1,000 career points on January 23, 2026 against Archbishop Hoban, and on March 3, 2026 a district semifinal win over Buckeye was the 500th of Dru Joyce's career.",
      "The 2026-27 team opened with a win over Shaker Heights and beat IMG Academy 65-56 in Columbus in December.",
    ], points: [
      { year: "Jan. 23, 2026", text: "DeCarlo Prince reaches 1,000 points." },
      { year: "March 3, 2026", text: "Win 500 for Dru Joyce, 79-45 over Buckeye." },
      { year: "Dec. 19, 2026", text: "65-56 over IMG Academy at the Holiday Hoopla in Columbus." },
    ],
    photo: { src: "/photos/500-n18.jpg", w: 1600, h: 1067, alt: "Players in white and an assistant coach with a raised arm celebrate beside Dru Joyce and the framed 500 career wins jersey", caption: "March 3, 2026: the team and Coach Dru Joyce after win 500", who: ["Dru Joyce"] } },
];

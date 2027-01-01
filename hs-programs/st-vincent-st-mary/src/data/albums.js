// PHOTO SETS. School pictures are from stvmathletics.com, where no photographer is named.
// Names are given only where a caption, a sign or a jersey number proves them.

const CC = (v) => `https://creativecommons.org/licenses/by-sa/${v}/`;
const W = "https://commons.wikimedia.org/wiki/File:";
export const sets = [
  {
    id: "win-500", title: "Win 500 for Coach Dru Joyce", season: "2025-26",
    sub: "79-45 over Buckeye in a district semifinal, LeBron James Arena, March 3, 2026",
    photos: [
      { src: "/photos/500-n21.jpg", w: 1600, h: 1067, alt: "Players and an assistant coach celebrate beside Dru Joyce, who holds a basketball next to the framed 500 career wins jersey", caption: "The team reaches Coach Dru Joyce after the final horn", who: ["Dru Joyce"] },
      { src: "/photos/500-n23.jpg", w: 1600, h: 1067, alt: "The team cheers with arms raised beside Dru Joyce and the framed jersey", caption: "Win 500, March 3, 2026", who: ["Dru Joyce"] },
      { src: "/photos/500-n20.jpg", w: 1600, h: 1067, alt: "Players dance toward Dru Joyce as he smiles at them", caption: "The players and their coach", who: ["Dru Joyce"] },
      { src: "/photos/500-n22.jpg", w: 1280, h: 1067, alt: "Dru Joyce alone on the court with the framed jersey that reads Coach Dru, 500 career wins", caption: "Coach Dru Joyce and the jersey the school gave him", who: ["Dru Joyce"] },
      { src: "/photos/500-joyce-tall.jpg", w: 800, h: 1200, alt: "Dru Joyce smiles with a basketball under his arm beside the framed jersey", caption: "Coach Dru Joyce", who: ["Dru Joyce"], pos: "50% 30%" },
      { src: "/photos/500-n14.jpg", w: 1600, h: 1067, alt: "Players jump and shout on the court while Dru Joyce watches them, smiling", caption: "The celebration starts", who: ["Dru Joyce"] },
      { src: "/photos/500-n15.jpg", w: 1600, h: 1067, alt: "Players crowd together laughing beside Dru Joyce and the framed jersey", caption: "Win 500", who: ["Dru Joyce"] },
      { src: "/photos/500-n18.jpg", w: 1600, h: 1067, alt: "Players in white and an assistant coach with a raised arm celebrate beside Dru Joyce", caption: "Win 500", who: ["Dru Joyce"] },
      { src: "/photos/500-n19.jpg", w: 1600, h: 1067, alt: "Players clap and an assistant coach raises both arms beside Dru Joyce", caption: "Win 500", who: ["Dru Joyce"] },
      { src: "/photos/500-board.jpg", w: 1400, h: 933, alt: "The video board reads St. Vincent-St. Mary boys basketball, 500 wins, congratulations, Dru Joyce", caption: "The video board that night" },
      { src: "/photos/500-n25.jpg", w: 1200, h: 800, alt: "Players surround their coach near the bleachers while fans stand and clap", caption: "The crowd stayed for it" },
    ],
  },
  {
    id: "teams-2026-27", title: "The 2026-27 teams", season: "2026-27",
    sub: "LeBron James Arena, November 2026. The banners overhead belong to other sports",
    photos: [
      { src: "/photos/2026-27-varsity.jpg", w: 1600, h: 1067, alt: "The 2026-27 varsity in white uniforms in two rows with four coaches, under the arena's championship banners", caption: "2026-27 varsity" },
      { src: "/photos/2026-27-jv.jpg", w: 1200, h: 800, alt: "The 2026-27 junior varsity team in two rows in front of the bleachers", caption: "2026-27 junior varsity" },
      { src: "/photos/2026-27-freshman.jpg", w: 1200, h: 800, alt: "The 2026-27 freshman team in two rows under the arena banners", caption: "2026-27 freshman team" },
    ],
  },
  {
    id: "prince-1000", title: "DeCarlo Prince reaches 1,000", season: "2025-26",
    sub: "January 23, 2026, against Archbishop Hoban at the University of Akron",
    photos: [
      { src: "/photos/prince-landscape.jpg", w: 1200, h: 675, alt: "A school graphic with DeCarlo Prince dribbling in the gym and the words 1,000 career points", caption: "The school's graphic for DeCarlo Prince's 1,000th point", who: ["DeCarlo Prince"] },
      { src: "/photos/prince-1000.jpg", w: 800, h: 1000, alt: "A school graphic of DeCarlo Prince in the green No. 13 jersey with the words 1,000 points, 1.23.2026 v. Archbishop Hoban", caption: "1,000 points, January 23, 2026", who: ["DeCarlo Prince"] },
    ],
  },
  {
    id: "teams-2025-26", title: "The 2025-26 teams", season: "2025-26",
    sub: "LeBron James Arena, November 2025",
    photos: [
      { src: "/photos/2025-26-varsity.jpg", w: 1200, h: 857, alt: "The 2025-26 varsity in green uniforms in two rows with the coaching staff, retired jerseys on the wall behind", caption: "2025-26 varsity, with the retired jerseys on the wall behind" },
      { src: "/photos/2025-26-jv.jpg", w: 1200, h: 857, alt: "The 2025-26 junior varsity team in green uniforms in two rows", caption: "2025-26 junior varsity" },
      { src: "/photos/2025-26-freshman.jpg", w: 1200, h: 857, alt: "The 2025-26 freshman team in white uniforms in two rows", caption: "2025-26 freshman team" },
    ],
  },
  {
    id: "alumni", title: "Alumni and a former coach", season: "",
    sub: "Wikimedia Commons pictures, credited below",
    photos: [
      { src: "/photos/alumni/branham-ohio-state.jpg", w: 637, h: 900, alt: "Malaki Branham defends in a red Ohio State uniform", caption: "Malaki Branham, VM21, at Ohio State in February 2022", who: ["Malaki Branham"], pos: "50% 12%", from: "commons", author: "MGoBlog", license: "CC BY-SA 2.0", licenseUrl: CC("2.0"), url: W + "Malaki_Branham_Eli_Brooks_(cropped).jpg" },
      { src: "/photos/alumni/branham-spurs.jpg", w: 675, h: 900, alt: "Malaki Branham in a black San Antonio Spurs uniform", caption: "Malaki Branham with San Antonio, December 2024", who: ["Malaki Branham"], pos: "50% 12%", from: "commons", author: "Frenchieinportland", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", url: W + "Malaki_Branham_San_Antonio_Spurs_2024.jpg" },
      { src: "/photos/alumni/graves-wide.jpg", w: 1200, h: 800, alt: "Jayvon Graves drives along the baseline in a white Buffalo uniform", caption: "Jayvon Graves, VM17, for Buffalo in January 2020", who: ["Jayvon Graves"], from: "commons", author: "Cay North", license: "CC BY-SA 2.0", licenseUrl: CC("2.0"), url: W + "Jayvon_Graves_Troy_Simons.jpg" },
      { src: "/photos/alumni/vj-king.jpg", w: 667, h: 1000, alt: "V.J. King, No. 25 in black, raises his arms on defense in the McDonald's All-American Game", caption: "V.J. King, No. 25, in the 2016 McDonald's All-American Game", who: ["V.J. King"], pos: "50% 25%", from: "commons", author: "TonyTheTiger", license: "CC BY-SA 4.0", licenseUrl: CC("4.0"), url: W + "20160330_MCDAAG_V._J._King_draws_the_defense.jpg" },
      { src: "/photos/coaches/keith-dambrot.jpg", w: 538, h: 560, alt: "Keith Dambrot in a blue jacket and tie", caption: "Keith Dambrot, head coach from 1998-99 to 2000-01, pictured in 2023", who: ["Keith Dambrot"], pos: "50% 20%", from: "commons", author: "Kenneth Aston Jr., U.S. Navy", license: "Public domain", url: W + "Keith_Dambrot_%2853330232555%29_%28cropped%29.jpg" },
    ],
  },
];

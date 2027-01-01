// PHOTO SETS: several pictures from one night or one day, kept together.
// Shown on the Photos page, under their title on Championships, on that season's
// page, and on the page of every player a photo names.
//   id       short name, letters and dashes
//   title    heading of the set
//   season   "2025-26": puts the set on that season's page and orders the sets
//   year, level   ONLY for a championship: match them to the title in titles.js. A title can have
//              more than one set. When two titles share year and level, name the second one with
//              titleKey: "2024-league-2" (the third is -3) in place of year and level
//   sub      one line under the heading (opponent, score, place), or ""
//   photos   [{ src, w, h, alt, caption, who, pos }]
//              src      "/photos/2026-district-01.jpg"
//              w, h     pixel size of the file (stops the page jumping while it loads)
//              alt      what is in the picture, one plain sentence
//              caption  who, what, when
//              who      ["First Last"]: names proven by a caption, the picture or a jersey number
//              pos      object-position for the places that crop, near "50% 20%"
//            A photo from Wikimedia Commons also carries: from: "commons", author, license, url
// Leave [] when there are none.
// PLACEHOLDER sets for a made up program. Replace all of them.

export const sets = [
  {
    id: "district-2026", title: "District title night", season: "2025-26", year: 2026, level: "district",
    sub: "Beat Filler Tech 66-49 at Sample Arena, Feb. 16, 2026",
    photos: [
      { src: "/photos/placeholder-title-3.svg", w: 1400, h: 900, alt: "Two players hold the district trophy", caption: "The district trophy comes home", who: ["Blake Example", "Finley Tryout"], pos: "50% 20%" },
      { src: "/photos/placeholder-title-4.svg", w: 1000, h: 1250, alt: "The bench in the last minute of the final", caption: "The bench in the last minute", pos: "50% 20%" },
      { src: "/photos/placeholder-title-1.svg", w: 1500, h: 1000, alt: "The team poses under the scoreboard", caption: "Under the scoreboard", pos: "50% 20%" },
    ],
  },
  {
    id: "media-day-2026", title: "Media day", season: "2026-27",
    sub: "Example Fieldhouse, November 2026",
    photos: [
      { src: "/photos/placeholder-team.svg", w: 1800, h: 900, alt: "The 2026-27 varsity team in two rows", caption: "The 2026-27 varsity" },
      { src: "/photos/placeholder-tall.svg", w: 1000, h: 1500, alt: "Blake Example spins a ball on one finger", caption: "Blake Example", who: ["Blake Example"], pos: "50% 20%" },
    ],
  },
];

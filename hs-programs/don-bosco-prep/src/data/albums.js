// PHOTO SETS: several pictures kept together.
//   id, title, season (optional), sub, photos [{ src, w, h, alt, caption, who, pos }]
// A photo from Wikimedia Commons also carries: from: "commons", author, license, licenseUrl, url

import { freeThrow, campus } from "./photos";

export const sets = [
  {
    id: "ironmen-in-the-nba", title: "Ironmen in the NBA",
    sub: "The two players whose numbers were retired in December 2026",
    photos: [
      { src: "/photos/alumni/dylan-harper-2026-game.jpg", w: 1200, h: 950, title: "Dylan Harper with the ball, 2026 Western Conference finals", alt: "Dylan Harper, in the white San Antonio uniform with the number 2, drives with the ball past a screen.",
        caption: "Dylan Harper, class of 2024, with San Antonio in the 2026 Western Conference finals", who: ["Dylan Harper"], pos: "70% 30%",
        from: "commons", author: "Petsbikes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Dylan_Harper_in_2026_Western_Conference_Finals.jpg" },
      { src: "/photos/alumni/ron-harper-jr.jpg", w: 618, h: 900, alt: "Ron Harper Jr. in the red Rutgers uniform with the number 24.",
        caption: "Ron Harper Jr., class of 2018, with Rutgers at Maryland, December 14, 2020", who: ["Ron Harper Jr."], pos: "50% 10%",
        from: "commons", author: "All-Pro Reels", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", url: "https://commons.wikimedia.org/wiki/File:Ron_Harper_Jr_2.jpg" },
      { src: "/photos/alumni/dylan-harper.jpg", w: 520, h: 693, alt: "Dylan Harper in the white San Antonio uniform with the number 2.",
        caption: "Dylan Harper in the 2026 Western Conference finals", who: ["Dylan Harper"], pos: "50% 12%",
        from: "commons", author: "Petsbikes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Dylan_Harper_in_2026_(cropped).jpg" },
    ],
  },
  {
    id: "in-college", title: "Ironmen in college",
    sub: "Official roster photos from this season",
    photos: [
      { src: "/photos/alumni/brady-loughlin.jpg", w: 451, h: 600, alt: "Brady Loughlin in the white Brown uniform.",
        caption: "Brady Loughlin, class of 2025, on the 2026-27 Brown roster. Photo: Brown Athletics", who: ["Brady Loughlin"], pos: "50% 15%" },
      { src: "/photos/alumni/malik-sheppard.jpg", w: 451, h: 600, alt: "Malik Sheppard in the white Sacred Heart uniform with the number 55.",
        caption: "Malik Sheppard, class of 2024, on the 2026-27 Sacred Heart roster. Photo: Sacred Heart Athletics", who: ["Malik Sheppard"], pos: "50% 15%" },
    ],
  },
  {
    id: "in-ramsey", title: "In Ramsey",
    sub: "From the school's own sites",
    photos: [freeThrow, campus],
  },
];

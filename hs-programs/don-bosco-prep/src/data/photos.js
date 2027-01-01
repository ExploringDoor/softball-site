// PHOTOS
// Every file is in public/photos and was looked at before it was listed.
//   2025-free-throw.jpg the library of the school's athletics site, taken January 7, 2025 (the file's own date)
//   campus.jpg          the banner of the school's campus page
// Every photo object: { src, w, h, alt, caption, who, pos, season }

// A second ball is in the air behind him, so it is not called a free throw. The file's own date is
// January 7, 2025, the night Bergen Catholic came to Ramsey (MaxPreps 2024-25 schedule, "vs").
export const freeThrow = { src: "/photos/2025-free-throw.jpg", w: 675, h: 1200, season: "2024-25", alt: "A Don Bosco Prep player in the maroon uniform with the number 11 shoots in front of full stands, a teammate behind him.",
  caption: "A full gym in Ramsey, January 7, 2025. From the school's athletics site", pos: "50% 45%" };
export const campus = { src: "/photos/campus.jpg", w: 1600, h: 336, alt: "Students in maroon cross the plaza in front of the chapel and a statue at Don Bosco Prep.",
  caption: "Don Bosco Prep, Ramsey. From the school's site", pos: "50% 50%" };

// Single photos on the Photos page. None: the two school pictures stand together in the "In Ramsey"
// set (albums.js), so the page has no heading with one picture under it.
export const gallery = [];

// Home page photo wall: whole photos in rows of even height.
export const wall = [
  { src: "/photos/alumni/dylan-harper-2026-game.jpg", w: 1200, h: 950, title: "Dylan Harper with the ball, 2026 Western Conference finals", alt: "Dylan Harper, in the white San Antonio uniform with the number 2, drives with the ball past a screen.",
    caption: "Dylan Harper, class of 2024, with San Antonio in the 2026 Western Conference finals",
    from: "commons", author: "Petsbikes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Dylan_Harper_in_2026_Western_Conference_Finals.jpg" },
  freeThrow,
  { src: "/photos/alumni/ron-harper-jr.jpg", w: 618, h: 900, alt: "Ron Harper Jr. in the red Rutgers uniform with the number 24.",
    caption: "Ron Harper Jr., class of 2018, with Rutgers in December 2020",
    from: "commons", author: "All-Pro Reels", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", url: "https://commons.wikimedia.org/wiki/File:Ron_Harper_Jr_2.jpg" },
];

// No cropped photo beside a page heading: the pictures on file are whole ones.
export const heads = {};

// One WHOLE photo for an inner page, beside the heading on a desktop, under it on a phone.
// None: the one team picture in the school's library is held back (a teammate is cut by any trim
// and a small child stands in it).
export const figures = {};

// CREDITS.
export const creditLines = {
  school: "The team and campus photos are from Don Bosco Prep's own athletics and school sites.",
  college: "College headshots are official roster photos from each college's athletics site.",
};
export const moreCredits = [];

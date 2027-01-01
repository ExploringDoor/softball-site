// PHOTOS
// Put files in public/photos. The program's own pictures, the school's, official
// college headshots and free licensed Wikimedia Commons only. Look at every photo
// before you list it: right team, right person, right year, no head cut off.
// Every photo object in every data file has the same keys:
//   src      "/photos/2026-huddle.jpg"
//   w, h     pixel size of the file (stops the page jumping while it loads)
//   alt      what is in the picture, one plain sentence
//   caption  who, what, when (optional but wanted)
//   who      ["First Last"] when a caption, the picture or a jersey number proves it (optional)
//   pos      object-position used where the photo is cropped, near "50% 20%"
//   from     "school" (the default), "college" or "commons". Commons photos also need
//            author, license and url (the file page): they are listed in the credits
// The files below are drawn PLACEHOLDERS so there is something to lay out.

// Single photos, grouped by season on the Photos page. Photos that belong
// together go in albums.js instead. Leave [] for none.
export const gallery = [
  { src: "/photos/placeholder-wide.svg", w: 1600, h: 1000, season: "2026-27", alt: "The team in a huddle before tip off", caption: "Before the home opener, December 2026", pos: "50% 20%" },
  { src: "/photos/placeholder-square.svg", w: 1200, h: 1200, season: "2026-27", alt: "Players on the bench stand up for a teammate", caption: "The bench, December 2026", pos: "50% 20%" },
  { src: "/photos/placeholder-action-1.svg", w: 1200, h: 800, season: "2026-27", alt: "Blake Example brings the ball up the floor", caption: "At Ipsum Catholic, December 2026", who: ["Blake Example"], pos: "50% 20%" },
  { src: "/photos/placeholder-tall.svg", w: 1000, h: 1500, season: "2018-19", alt: "A player holds the state medal", caption: "State medal, March 2019", pos: "50% 20%" },
];

// Home page photo wall: up to four whole photos in rows of even height, so w and h
// matter. Mix tall and wide ones. Leave [] to drop the block.
export const wall = [
  { src: "/photos/placeholder-tall.svg", w: 1000, h: 1500, alt: "A player holds the state medal", caption: "State medal, 2019" },
  { src: "/photos/placeholder-square.svg", w: 1200, h: 1200, alt: "Players on the bench stand up for a teammate" },
  { src: "/photos/placeholder-title-4.svg", w: 1000, h: 1250, alt: "The bench in the last minute of the final" },
  { src: "/photos/placeholder-action-1.svg", w: 1200, h: 800, alt: "Blake Example brings the ball up the floor", caption: "On the road" },
];

// Photo BESIDE the heading of an inner page, keyed by page id (see src/routes.js): the
// right 46% of the heading on a desktop, a 16 by 9 strip on top on a phone. It is
// cropped, so use a wide action picture and set pos. A page with no entry shows the logo
// watermark instead, which looks finished.
//   schedule: { src: "/photos/action.jpg", alt: "What it shows", pos: "50% 22%" }
export const heads = {
  schedule: { src: "/photos/placeholder-wide.svg", alt: "The team in a huddle before tip off", pos: "50% 20%" },
};

// One WHOLE photo for an inner page, keyed by page id (or "season-2024-25"): beside the heading
// on a desktop, under it on a phone. Never cropped, so this is the place for team photos.
// "roster" is this season's team photo.
export const figures = {
  roster: { src: "/photos/placeholder-team.svg", w: 1800, h: 900, alt: "The 2026-27 varsity team in two rows", caption: "The 2026-27 varsity. Media day, November 2026" },
  championships: { src: "/photos/placeholder-title-1.svg", w: 1500, h: 1000, alt: "The 2018-19 team with the state trophy at center court", caption: "State champions, March 23, 2019" },
};

// CREDITS. Commons pictures are listed one by one from the photo's own author,
// license and url. These two lines cover everything else. "" drops a line.
export const creditLines = {
  school: "Placeholder: team, player and championship photos are from the school's own galleries and news posts.",
  college: "College headshots are official roster photos from each college's athletics site.",
};
// Commons photos with no place of their own for a credit: the photo of a player or of the head
// coach (an address and nothing else), and pictures written into Hero.jsx or Signature.jsx:
//   { title: "What it shows", author, license, licenseUrl, url, from: "commons" }
export const moreCredits = [];

// PHOTOS
// Put files in public/photos. Team photos only: the program's own pictures, no
// stock, nothing from a news outlet or a photographer, nothing with a watermark.
// Look at every photo before you list it: right team, no head cut off.
//   src      "/photos/2026-huddle.jpg"
//   alt      what is in the picture, one plain sentence
//   w, h     pixel size of the file (stops the page jumping while it loads)
//   season   "2026-27" groups the gallery, newest first
//   pos      object-position used when the photo is cropped (keep near "50% 20%")
//   caption  optional short line, credit: optional
// The files listed below are drawn PLACEHOLDERS so the template has something to
// lay out. Delete them and list real photos, or leave gallery [] for an empty state.

export const gallery = [
  { src: "/photos/placeholder-wide.svg", alt: "Placeholder wide photo", w: 1600, h: 1000, season: "2026-27", pos: "50% 20%", caption: "Wide placeholder" },
  { src: "/photos/placeholder-tall.svg", alt: "Placeholder tall photo", w: 1000, h: 1500, season: "2026-27", pos: "50% 20%" },
  { src: "/photos/placeholder-square.svg", alt: "Placeholder square photo", w: 1200, h: 1200, season: "2026-27", pos: "50% 20%" },
  { src: "/photos/placeholder-team.svg", alt: "Placeholder team photo, shown whole", w: 1800, h: 900, season: "2026-27", pos: "50% 50%", whole: true },
  { src: "/photos/placeholder-tall.svg", alt: "Placeholder tall photo two", w: 1000, h: 1500, season: "2025-26", pos: "50% 20%" },
  { src: "/photos/placeholder-wide.svg", alt: "Placeholder wide photo two", w: 1600, h: 1000, season: "2025-26", pos: "50% 20%" },
  { src: "/photos/placeholder-square.svg", alt: "Placeholder square photo two", w: 1200, h: 1200, season: "2025-26", pos: "50% 20%" },
];

// Home page photo wall: up to four photos, the first is the big one.
// Leave [] to drop the block even when the flag is on.
export const wall = [
  { src: "/photos/placeholder-tall.svg", alt: "Placeholder tall photo", pos: "50% 20%", caption: "Together" },
  { src: "/photos/placeholder-square.svg", alt: "Placeholder square photo", pos: "50% 20%" },
  { src: "/photos/placeholder-square.svg", alt: "Placeholder square photo", pos: "50% 20%" },
  { src: "/photos/placeholder-wide.svg", alt: "Placeholder wide photo", pos: "50% 20%", caption: "On the road" },
];

// Photo behind the heading of an inner page, keyed by page id (see src/routes.js).
// A page with no entry shows the logo watermark instead, which looks finished.
//   schedule: { src: "/photos/action.jpg", pos: "50% 22%" }
export const heads = {
  schedule: { src: "/photos/placeholder-wide.svg", pos: "50% 20%" },
  championships: { src: "/photos/placeholder-team.svg", pos: "50% 40%" },
};

// One line under the gallery saying where the photos came from. "" to drop it.
export const photoCredit = "Placeholder: photos from the program's own account.";

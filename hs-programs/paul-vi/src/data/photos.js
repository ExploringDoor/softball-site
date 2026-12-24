// PHOTOS. Team pictures are from the program's own Instagram, @pvihoops.
// Two 2020 action pictures and six alumni portraits are freely licensed files from
// Wikimedia Commons; nine portraits are official college roster headshots. Every
// credit is listed in photoCredits and shown on the Photos page.

export const gallery = [
  { src: "/photos/2026-honolulu-team.jpg", alt: "The 2026-27 Panthers sit together on a low wall in Honolulu during the 'Iolani Classic", w: 1600, h: 885, season: "2026-27", pos: "50% 40%", whole: true, caption: "Honolulu, December 2026" },
  { src: "/photos/2026-locker-room-awards.jpg", alt: "Five Panthers in black road uniforms hold the team's postgame awards in a locker room", w: 1200, h: 742, season: "2025-26", pos: "50% 30%", whole: true, caption: "Postgame awards, February 2026" },
  { src: "/photos/2020-keels-wcac.jpg", alt: "Trevor Keels drives to the basket in a black Paul VI uniform at the 2020 WCAC tournament", w: 1100, h: 1650, season: "2019-20", pos: "50% 25%", whole: true, caption: "Trevor Keels, 2020 WCAC tournament" },
  { src: "/photos/2020-roach-wcac.jpg", alt: "Jeremy Roach in a black Paul VI uniform at the 2020 WCAC tournament", w: 1100, h: 1106, season: "2019-20", pos: "50% 10%", whole: true, caption: "Jeremy Roach, 2020 WCAC tournament" },
];

// Home page photo row. Every picture keeps its own shape, so nothing is cropped.
export const wall = [
  { src: "/photos/2020-keels-wcac.jpg", alt: "Trevor Keels drives to the basket in a black Paul VI uniform", w: 1100, h: 1650, caption: "Trevor Keels, 2020" },
  { src: "/photos/2026-honolulu-team.jpg", alt: "The 2026-27 Panthers in Honolulu during the 'Iolani Classic", w: 1600, h: 885, caption: "Honolulu, December 2026", lead: true },
  { src: "/photos/2020-roach-wcac.jpg", alt: "Jeremy Roach in a black Paul VI uniform", w: 1100, h: 1106, caption: "Jeremy Roach, 2020" },
];

// No cropped photo sits behind a page heading: the team pictures are whole team shots.
export const heads = {};

export const photoCredit = "Team photos from the team's Instagram, @pvihoops.";

// Pictures of championship teams: only when the post itself proves which title it is.
//   { src, alt, w, h, title: "2026 'Iolani Classic champions", caption }
// None is cleared yet: every title picture in the program's posts is a designed
// graphic or a photographer's own post (see IMAGE GAPS in the build report).
export const champPhotos = [];

// Credits for pictures of alumni and the two 2020 action pictures.
export const photoCredits = [
  { who: "Trevor Keels, two pictures (2020 WCAC tournament)", source: "Wikimedia Commons", author: "All-Pro Reels", license: "CC BY-SA 2.0, portrait cropped", url: "https://commons.wikimedia.org/wiki/File:Trevor_Keels.jpg" },
  { who: "Jeremy Roach, two pictures (2020 WCAC tournament)", source: "Wikimedia Commons", author: "All-Pro Reels", license: "CC BY-SA 2.0, portrait cropped", url: "https://commons.wikimedia.org/wiki/File:Jeremy_Roach.jpg" },
  { who: "Erick Green", source: "Wikimedia Commons", author: "Sakhalinio", license: "CC BY-SA 4.0, cropped", url: "https://commons.wikimedia.org/wiki/File:Erick_Green_1_Fenerbah%C3%A7e_men%27s_basketball_TSL_20181204.jpg" },
  { who: "V.J. King", source: "Wikimedia Commons", author: "TonyTheTiger", license: "CC BY-SA 4.0, cropped", url: "https://commons.wikimedia.org/wiki/File:20160330_MCDAAG_V._J._King.jpg" },
  { who: "Josh Reaves", source: "Wikimedia Commons", author: "Alexander Jonesi", license: "CC BY-SA 2.0, cropped", url: "https://commons.wikimedia.org/wiki/File:Josh_Reaves.jpg" },
  { who: "Josh Oduro", source: "Wikimedia Commons", author: "All-Pro Reels", license: "CC BY-SA 2.0, cropped", url: "https://commons.wikimedia.org/wiki/File:Josh_Oduro_2021.jpg" },
  { who: "Jordan Smith Jr.", source: "College roster", author: "University of Arkansas Athletics", license: "official roster headshot", url: "https://arkansasrazorbacks.com/sports/m-baskbl/roster/player/jordan-smith-jr" },
  { who: "Adlan Elamin", source: "College roster", author: "University of Cincinnati Athletics", license: "official roster headshot", url: "https://gobearcats.com/sports/mens-basketball/roster/player/adlan-elamin" },
  { who: "Ben Hammond", source: "College roster", author: "Virginia Tech Athletics", license: "official roster headshot", url: "https://hokiesports.com/sports/mens-basketball/roster/player/ben-hammond" },
  { who: "Lawrence \"Turk\" Brown III", source: "College roster", author: "Florida Gulf Coast Athletics", license: "official roster headshot", url: "https://fgcuathletics.com/sports/mens-basketball/roster" },
  { who: "Patrick Ngongba II", source: "College roster", author: "Duke Athletics", license: "official roster headshot", url: "https://goduke.com/sports/mens-basketball/roster" },
  { who: "Darren Harris", source: "College roster", author: "Indiana University Athletics", license: "official roster headshot", url: "https://iuhoosiers.com/sports/mens-basketball/roster" },
  { who: "Isaiah Abraham", source: "College roster", author: "Kansas State Athletics", license: "official roster headshot", url: "https://www.kstatesports.com/sports/mens-basketball/roster" },
  { who: "Garrett Sundra", source: "College roster", author: "James Madison Athletics", license: "official roster headshot", url: "https://jmusports.com/sports/mens-basketball/roster" },
  { who: "DeShawn Harris-Smith", source: "College roster", author: "Delaware Athletics", license: "official roster headshot", url: "https://bluehens.com/sports/mens-basketball/roster" },
];
export const photoCreditNote = "Team photos are from the program's Instagram, @pvihoops. College headshots (Arkansas, Florida Gulf Coast, Cincinnati, Duke, Indiana, Kansas State, Virginia Tech, James Madison and Delaware) come from each college's official roster page. The other portraits and the two 2020 action pictures are freely licensed files on Wikimedia Commons, credited below with a link to each file. Where no real picture of a player has been found, his initials are shown instead.";

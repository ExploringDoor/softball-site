// PHOTOS
// Team photos are from the program's own Instagram, @gormanhoops (pulled by hand by the
// site builder). Each was looked at before use: right team, no watermark, no photographer
// credit, no head cut off. Players are not named in captions.
//   src, alt, w, h, season, pos (object-position when cropped), caption, whole (never crop)

export const gallery = [
  { src: "/photos/2026-03-coach-carter-award.jpg", alt: "Coach Mike Carter holds a lifetime achievement plaque for 30 years of basketball service, with four well wishers in front of orange, blue and white balloons", w: 720, h: 900, season: "2025-26", pos: "50% 25%", caption: "Coach \"Big\" Mike Carter, honored for 30 years of basketball service, March 2026", whole: true },
  { src: "/photos/2025-state-champions-banner.jpg", alt: "The 2025 Gaels and the Gorman cheer team gather on the court behind the Nevada State Champions 5A Boys Basketball 2024-2025 banner", w: 1440, h: 1080, season: "2024-25", pos: "50% 34%", caption: "State champions, Cox Pavilion, February 2025", whole: true },
  { src: "/photos/2025-state-champions-team.jpg", alt: "Players in championship shirts hold the 2024-2025 Nevada state champions banner and trophy", w: 519, h: 519, season: "2024-25", pos: "50% 30%", caption: "Back to back, February 2025", whole: true },
  { src: "/photos/2025-state-trophy.jpg", alt: "A player in sunglasses holds the 2025 NIAA Class 5A state championship trophy in the locker room", w: 900, h: 900, season: "2024-25", pos: "50% 18%", caption: "The 2025 Class 5A trophy" },
  { src: "/photos/2025-state-final-floor.jpg", alt: "Two Gorman players in white home uniforms on the floor at Cox Pavilion during the 2025 state tournament", w: 720, h: 480, season: "2024-25", pos: "50% 30%", caption: "On the floor at Cox Pavilion, February 2025" },
  { src: "/photos/2025-01-above-the-rim.jpg", alt: "A Gorman player in an orange road uniform reaches the rim over a defender", w: 900, h: 900, season: "2024-25", pos: "42% 30%", caption: "Above the rim, January 2025" },
  { src: "/photos/2024-gym-dunk-banners.jpg", alt: "A Gorman player hangs on the rim after a dunk in the home gym, with the Tarkanian Classic champions banner on the wall behind", w: 1080, h: 1350, season: "2024-25", pos: "50% 30%", caption: "In the House of Glory, December 2024" },
  { src: "/photos/2024-12-dunk.jpg", alt: "A Gorman player dunks with two hands in a white and orange uniform", w: 720, h: 900, season: "2024-25", pos: "45% 22%", caption: "Two hands, December 2024" },
  { src: "/photos/2024-12-liberty.jpg", alt: "A Gorman shooter rises over a Liberty defender in front of a full student section", w: 720, h: 900, season: "2024-25", pos: "50% 35%", caption: "Liberty at Gorman, December 2024" },
  { src: "/photos/2024-06-summer.jpg", alt: "A Gorman player seen from behind gives a thumbs up to the bench in an arena", w: 720, h: 900, season: "2023-24", pos: "50% 40%", caption: "Summer ball, June 2024" },
  { src: "/photos/banner-state-champions.jpg", alt: "The blue banner in the Gorman gym that reads The Tradition Continues, Nevada State Champions, with every title year from 1962 to 2024", w: 804, h: 900, season: "2023-24", pos: "50% 30%", caption: "The state champions banner in the gym, March 2024, before 2025 was added", whole: true },
  { src: "/photos/2024-state-champions-team.jpg", alt: "The 2024 Gaels pose with the NIAA state championship trophy at an arena, one player in a 2024 State Champs shirt", w: 1200, h: 1200, season: "2023-24", pos: "50% 35%", caption: "The 2024 champions with the trophy, March 2024", whole: true },
  { src: "/photos/2024-state-championships-floor.jpg", alt: "Gorman in orange brings the ball up at the Thomas and Mack Center in front of a State Championships sign", w: 720, h: 900, season: "2023-24", pos: "50% 45%", caption: "At the 2024 state championships, Thomas & Mack Center" },
  { src: "/photos/2024-state-trophy.jpg", alt: "A player sits in the locker room with the 2024 NIAA Class 5A state championship trophy", w: 721, h: 900, season: "2023-24", pos: "50% 22%", caption: "The 2024 Class 5A trophy" },
];

// Home page photo wall: up to four photos, the first is the big one.
export const wall = [
  { src: "/photos/2024-gym-dunk-banners.jpg", alt: "A Gorman player hangs on the rim in the home gym under the banners", pos: "50% 30%", caption: "House of Glory" },
  { src: "/photos/2024-12-dunk.jpg", alt: "A Gorman player dunks with two hands", pos: "45% 20%" },
  { src: "/photos/2025-01-above-the-rim.jpg", alt: "A Gorman player reaches the rim in an orange uniform", pos: "40% 25%" },
  { src: "/photos/2024-12-liberty.jpg", alt: "A Gorman shooter rises in front of the student section", pos: "50% 32%", caption: "Liberty at Gorman" },
];

// Photo behind the heading of an inner page, keyed by page id.
export const heads = {
  schedule: { src: "/photos/2024-12-liberty.jpg", pos: "50% 34%" },
  championships: { src: "/photos/2025-state-champions-banner.jpg", pos: "50% 36%" },
  photos: { src: "/photos/2024-gym-dunk-banners.jpg", pos: "50% 28%" },
  rivalry: { src: "/photos/2024-state-championships-floor.jpg", pos: "50% 70%" },
};

// Championship photos, each tied to a title by what the picture itself shows.
//   year (of the title), src, alt, caption, whole, proof (why it belongs to that title)
export const titlePhotos = [
  { year: 2025, src: "/photos/2025-state-champions-banner.jpg", w: 1440, h: 1080, whole: true, alt: "The 2025 Gaels and cheer team with the Nevada State Champions 5A Boys Basketball 2024-2025 banner", caption: "2025 state champions with the banner, Cox Pavilion", proof: "The banner in the picture reads Nevada State Champions, 5A Boys Basketball, 2024-2025." },
  { year: 2025, src: "/photos/2025-state-trophy.jpg", w: 900, h: 900, alt: "A player holds the 2025 Class 5A state championship trophy", caption: "The 2025 Class 5A trophy", pos: "50% 18%", proof: "The trophy plate reads State Championships 2025, Boys Basketball, Class 5A Champion." },
  { year: 2024, src: "/photos/2024-state-champions-team.jpg", w: 1200, h: 1200, whole: true, alt: "The 2024 Gaels with the NIAA state championship trophy", caption: "The 2024 champions with the trophy", proof: "The trophy and a 2024 State Champs shirt are in the picture; posted March 2024." },
  { year: 2024, src: "/photos/2024-state-trophy.jpg", w: 721, h: 900, alt: "A player holds the 2024 Class 5A state championship trophy", caption: "The 2024 Class 5A trophy", pos: "50% 22%", proof: "The trophy plate reads State Championships 2024, Boys Basketball, Class 5A Champion." },
];
export const bannerPhoto = { src: "/photos/banner-state-champions.jpg", w: 804, h: 900, alt: "The Tradition Continues banner in the Gorman gym listing every state championship year from 1962 to 2024", caption: "The banner in the gym, photographed in March 2024. The 2025 title has been won since." };

export const photoCredit = "Team photos from the program's Instagram, @gormanhoops.";

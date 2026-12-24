// PHOTOS
// Two sources, both the program's own: the team's Instagram (@devonprepbball,
// pulled by hand) and the school's athletics site (dpathletics.org). No
// watermarks, no photographer credits, no graphics. Every file was looked at.
//   whole: true marks a team photo that is never cropped.

export const gallery = [
  { src: "/photos/devon-pit.jpg", alt: "The student section, the Devon Pit, on its feet behind the basket in the Devon Prep gym", w: 1066, h: 1600, season: "2026-27", pos: "50% 22%", caption: "The Devon Pit, December 2026" },
  { src: "/photos/home-opener.jpg", alt: "A Devon Prep guard brings the ball up against a defender in the home gym", w: 934, h: 1400, season: "2026-27", pos: "50% 22%", caption: "Home opener, December 2026" },
  { src: "/photos/pcl-opener.jpg", alt: "A Devon Prep player holds the ball on the wing and reads a defender", w: 934, h: 1400, season: "2026-27", pos: "50% 18%", caption: "At home, December 2026" },
  { src: "/photos/gym.jpg", alt: "The Devon Prep gymnasium: timber arches over a court lettered Devon Prep and Roll Tide", w: 1024, h: 554, season: "2026-27", pos: "50% 50%", whole: true, caption: "Devon Prep Gymnasium" },
  { src: "/photos/team-2026-champions.jpg", alt: "The 2026 Devon Prep team and coaches with the PIAA Class 4A championship trophy and sign at the Giant Center", w: 1800, h: 1200, season: "2025-26", pos: "50% 50%", whole: true, caption: "PIAA Class 4A champions, March 19, 2026" },
  { src: "/photos/title-2026-final-shot.jpg", alt: "A Devon Prep player rises to the basket during the 2026 Class 4A final", w: 1400, h: 934, season: "2025-26", pos: "50% 30%", whole: true, caption: "PIAA Class 4A final, March 19, 2026" },
  { src: "/photos/title-2026-pit.jpg", alt: "Devon Prep students in gold cheer at the 2026 Class 4A championship game", w: 1600, h: 1067, season: "2025-26", pos: "50% 40%", whole: true, caption: "The Devon Pit at the 2026 state final" },
  { src: "/photos/title-2026-arms.jpg", alt: "Devon Prep players stand arm in arm under the scoreboard at the Giant Center", w: 1400, h: 934, season: "2025-26", pos: "50% 50%", whole: true, caption: "Giant Center, March 2026" },
  { src: "/photos/huddle-2026.jpg", alt: "The Devon Prep coaches and players in a timeout huddle", w: 1200, h: 800, season: "2025-26", pos: "50% 40%", whole: true, caption: "Timeout, 2025-26" },
  { src: "/photos/above-the-rim-2026.jpg", alt: "A Devon Prep player goes up to the rim, seen from above the basket", w: 1200, h: 800, season: "2025-26", pos: "50% 40%", whole: true },
  { src: "/photos/layup-2026.jpg", alt: "A Devon Prep player lays the ball in during a 2026 playoff game", w: 1200, h: 800, season: "2025-26", pos: "50% 40%", whole: true },
  { src: "/photos/trophies-four.jpg", alt: "Four PIAA state championship trophies in a row, each draped with a net", w: 1438, h: 753, season: "2025-26", pos: "50% 40%", whole: true, caption: "2022, 2024, 2025, 2026" },
  { src: "/photos/jumper.jpg", alt: "A Devon Prep player rises for a jump shot", w: 1400, h: 934, season: "2025-26", pos: "32% 15%", whole: true },
  { src: "/photos/trophies-ride.jpg", alt: "State championship trophies and nets buckled into the seats of a car", w: 1200, h: 900, season: "2025-26", pos: "50% 60%", caption: "The ride home" },
  { src: "/photos/title-2025-final.jpg", alt: "A Devon Prep player lays the ball in over a Berks Catholic defender in the 2025 Class 4A final", w: 1154, h: 1290, season: "2024-25", pos: "50% 30%", whole: true, caption: "PIAA Class 4A final, March 27, 2025" },
  { src: "/photos/title-2025-trophy.jpg", alt: "The 2025 state championship trophy wrapped in a net and buckled into a car seat", w: 800, h: 1000, season: "2024-25", pos: "50% 40%", whole: true, caption: "The 2025 trophy" },
  { src: "/photos/bench-2025.jpg", alt: "The Devon Prep bench jumps up to celebrate a basket", w: 1290, h: 811, season: "2024-25", pos: "50% 22%", whole: true, caption: "February 2025" },
  { src: "/photos/title-2024-hershey-bound.jpg", alt: "The 2024 Devon Prep team in a gym, each player holding up a Hershey bar", w: 1440, h: 754, season: "2023-24", pos: "50% 30%", whole: true, caption: "Hershey bound, March 19, 2024" },
  { src: "/photos/title-2024-net.jpg", alt: "A backboard and rim with the net cut off", w: 1290, h: 699, season: "2023-24", pos: "50% 50%", whole: true, caption: "March 23, 2024" },
  { src: "/photos/title-2024-trophy.jpg", alt: "The 2024 Class 3A state championship trophy and a net on a car seat", w: 800, h: 1000, season: "2023-24", pos: "50% 40%", whole: true, caption: "The 2024 trophy" },
  { src: "/photos/title-2022-banner.jpg", alt: "The 2022 Devon Prep team in front of the school with a PIAA 3A State Champions banner and the trophy", w: 1600, h: 1066, season: "2021-22", pos: "50% 40%", whole: true, caption: "PIAA Class 3A champions, March 2022" },
];

// Home page photo wall: the first is the big one.
export const wall = [
  { src: "/photos/devon-pit.jpg", alt: "The Devon Pit student section on its feet", pos: "50% 20%", caption: "The Devon Pit" },
  { src: "/photos/home-opener.jpg", alt: "A Devon Prep guard brings the ball up in the home gym", pos: "50% 24%" },
  { src: "/photos/pcl-opener.jpg", alt: "A Devon Prep player holds the ball on the wing", pos: "62% 18%" },
  { src: "/photos/bench-2025.jpg", alt: "The Devon Prep bench celebrates", pos: "55% 24%", caption: "February 2025" },
];

// Photo behind the heading of an inner page. Only photos with no people in the
// crop are used here, so no head can be cut.
export const heads = {
  schedule: { src: "/photos/gym.jpg", pos: "50% 62%" },
  championships: { src: "/photos/trophies-four.jpg", pos: "50% 38%" },
  history: { src: "/photos/gym.jpg", pos: "50% 30%" },
};

export const photoCredit = "Photos from the team's Instagram, @devonprepbball, and from the school's own sites, dpathletics.org and devonprep.com.";

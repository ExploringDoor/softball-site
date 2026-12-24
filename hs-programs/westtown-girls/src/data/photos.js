// PHOTOS. Team and championship pictures are Westtown School's own, from its
// website (no watermark, no photographer credit), plus one from the team's
// Instagram. Each was looked at before listing. Team photos are marked whole and
// are never cropped. Alumni headshots live in alumni.js with their roster pages.

export const gallery = [
  { src: "/photos/fsl-2026-champions.jpg", alt: "The 2025-26 team with medals behind the Friends Schools League champions sign", w: 1536, h: 1024, season: "2025-26", pos: "50% 45%", whole: true, caption: "League champions, Feb. 13, 2026" },
  { src: "/photos/signees-2027.jpg", alt: "Three seniors in Charleston, South Carolina and Virginia Tech shirts on signing day", w: 1200, h: 901, season: "2026-27", pos: "50% 25%", whole: true, caption: "Signing day, fall 2026" },
  { src: "/photos/paisaa-2025-champions.jpg", alt: "The 2024-25 team and coaches with the PAISAA champions plaque", w: 1600, h: 1070, season: "2024-25", pos: "50% 30%", whole: true, caption: "State champions, March 2, 2025" },
  { src: "/photos/fsl-2025-champions.jpg", alt: "The 2024-25 team with the Friends Schools League champion plaque at La Salle", w: 1600, h: 1070, season: "2024-25", pos: "50% 30%", whole: true, caption: "League champions, Feb. 7, 2025" },
  { src: "/photos/team-2025-home-court.jpg", alt: "The 2024-25 team on Coach Downey Court under the championship banners, marking a 1,000 point night", w: 1440, h: 1080, season: "2024-25", pos: "50% 40%", whole: true, caption: "Coach Downey Court, 2025" },
  { src: "/photos/gym-banners.jpg", alt: "The championship banners on the wall of Coach Downey Court, with the girls basketball banner second from left", w: 1440, h: 268, season: "2024-25", pos: "20% 50%", whole: true, caption: "The banners on Coach Downey Court, 2025" },
  { src: "/photos/paisaa-2022-champions.jpg", alt: "The 2021-22 team and coaches with the PAISAA champions plaque", w: 388, h: 185, season: "2021-22", pos: "50% 30%", whole: true, caption: "First state champions, March 5, 2022" },
  { src: "/photos/fsl-2022-champions.jpg", alt: "The 2021-22 team with the Friends Schools League champion plaque at La Salle", w: 378, h: 185, season: "2021-22", pos: "50% 30%", whole: true, caption: "League champions, Feb. 18, 2022" },
  { src: "/photos/team-2026-27.jpg", alt: "The 2026-27 varsity in white uniforms, fifteen players in a line on Coach Downey Court", w: 1060, h: 306, season: "2026-27", pos: "50% 30%", whole: true, caption: "The 2026-27 team" },
  { src: "/photos/team-2025-26.jpg", alt: "The 2025-26 team in practice jerseys on Coach Downey Court under the championship banners", w: 1416, h: 596, season: "2025-26", pos: "50% 40%", whole: true, caption: "The 2025-26 team on Coach Downey Court" },
  { src: "/photos/all-league-2026.jpg", alt: "Jordyn Palmer, Jada Lynch, Ashley Kreiger and Atlee Vanesko hold Friends Schools League certificates on stage", w: 650, h: 700, season: "2025-26", pos: "50% 20%", whole: true, caption: "League honors, 2025-26 winter awards" },
  { src: "/photos/palmer-1000-points.jpg", alt: "Jordyn Palmer, No. 20, on the court with family and fans holding 1,000 points signs", w: 1600, h: 1067, season: "2024-25", pos: "50% 30%", whole: true, caption: "Jordyn Palmer, 1,000 points, 2024-25" },
  { src: "/photos/all-league-2024.jpg", alt: "Jordyn Palmer and Savannah Curry hold 2024 Friends Schools League first team certificates", w: 900, h: 931, season: "2023-24", pos: "50% 20%", whole: true, caption: "Jordyn Palmer and Savannah Curry, All-League first team, 2024" },
  { src: "/photos/fsl-2026-both-teams.jpg", alt: "The Westtown girls and boys teams together with both Friends Schools League plaques", w: 1600, h: 1067, season: "2025-26", pos: "50% 40%", whole: true, caption: "Both Westtown teams, Feb. 13, 2026" },
  { src: "/photos/paisaa-2022-celebration.jpg", alt: "Westtown players celebrate on the floor at La Salle after the 2022 state final", w: 1920, h: 600, season: "2021-22", pos: "40% 40%", whole: true, caption: "The celebration, March 5, 2022" },
  { src: "/photos/bench-2023.jpg", alt: "Three Westtown players smile on the bench during a game", w: 505, h: 533, season: "2022-23", pos: "50% 20%", whole: true, caption: "On the bench, school photo posted March 2023" },
  { src: "/photos/action-drive.jpg", alt: "A Westtown player goes up for a layup on Coach Downey Court, banners on the far wall", w: 1280, h: 587, season: "", pos: "30% 30%", whole: true, caption: "Coach Downey Court" },
  { src: "/photos/action-guard.jpg", alt: "A Westtown guard brings the ball up the floor on Coach Downey Court", w: 1600, h: 658, season: "", pos: "80% 20%", whole: true, caption: "Coach Downey Court" },
];

// Home page photo wall: off. The team photos would be cut by its fixed frames.
export const wall = [];

// Photo behind a page heading. Only the wide action photo is safe in that slot.
export const heads = {
  schedule: { src: "/photos/action-guard.jpg", pos: "82% 14%" },
  roster: { src: "/photos/action-drive.jpg", pos: "22% 22%" },
};

// A photo shown WHOLE inside a page, under the heading.
export const figures = {
  banners: { src: "/photos/gym-banners.jpg", alt: "The championship banners on the wall of Coach Downey Court, with the girls basketball banner second from left", w: 1440, h: 268, caption: "The real thing: the girls basketball banner on Coach Downey Court as it read in early 2025, with 1996, 1997, 2020, 2022, 2023 and 2024" },
  lastseason: { src: "/photos/fsl-2026-champions.jpg", alt: "The 2025-26 team with medals behind the Friends Schools League champions sign", w: 1536, h: 1024, caption: "Friends Schools League champions, La Salle University, Feb. 13, 2026" },
  nextlevel: { src: "/photos/signees-2027.jpg", alt: "Three seniors in Charleston, South Carolina and Virginia Tech shirts on signing day", w: 1200, h: 901, caption: "Signing day, fall 2026: Lara Csaplar-Nagy, Jordyn Palmer and Ashley Kreiger" },
  thousand: { src: "/photos/palmer-1000-points.jpg", alt: "Jordyn Palmer, No. 20, on the court with family and fans holding 1,000 points signs", w: 1600, h: 1067, caption: "Jordyn Palmer's 1,000th point, 2024-25 (school photo)" },
  roster: { src: "/photos/team-2026-27.jpg", alt: "The 2026-27 varsity in white uniforms, fifteen players in a line on Coach Downey Court", w: 1060, h: 306, caption: "The 2026-27 team (team Instagram, Dec. 23, 2026)" },
  "season-2025-26": { src: "/photos/team-2025-26.jpg", alt: "The 2025-26 team in practice jerseys on Coach Downey Court under the championship banners", w: 1416, h: 596, caption: "The 2025-26 team on Coach Downey Court" },
  "season-2023-24": { src: "/photos/all-league-2024.jpg", alt: "Jordyn Palmer and Savannah Curry hold 2024 Friends Schools League first team certificates", w: 900, h: 931, caption: "Jordyn Palmer and Savannah Curry, All-League first team, 2024" },
  "season-2024-25": { src: "/photos/fsl-2025-champions.jpg", alt: "The 2024-25 team with the Friends Schools League champion plaque at La Salle", w: 1600, h: 1070, caption: "League champions, La Salle University, Feb. 7, 2025" },
};

export const photoCredit = "Photos from Westtown School's website and the team's Instagram, @westtowngirlsbasketball.";

// Shown as a list on the Photos page.
export const photoCredits = [
  "Team, championship, signing day and game photos: Westtown School's own website, westtown.edu.",
  "The banners on Coach Downey Court: the team's Instagram, @westtowngirlsbasketball.",
  "Current players: Jordyn Palmer, Ashley Kreiger and Lara Csaplar-Nagy from the school's fall 2026 signing day photos; Ishana Sundararajan, Maura Wiggers and Lara Csaplar-Nagy from the team's own game day posts; Venessa Kostic, Trinity Ingram and Radhi Sundararajan from the team's own 2026-27 team photo. Each is matched by jersey number to the published roster.",
  "Game photos from the 2026 league final, the 2026 state final and the Nov. 18, 2025 home game: Photo: Westtown School, from the school's own photo library. Players are named only where the jersey number in the picture matches the roster.",
  "Team photos for 2025-26 and 2026-27: the team's Instagram. Award night and 1,000 point photos: Westtown School's website, with the names read from the certificates and signs in the pictures.",
  "Alumni headshots: each college's official 2026-27 women's basketball roster page (Tennessee, SMU, Bowling Green, South Florida, Ohio State, Hampton and Drexel). Olivia Jones is from the team's own March 2025 game day post and Helena Lasic from the school's December 2021 signing day photo. Anyone else shows her initials.",
  "No stock photos and no generated images are used anywhere on this site.",
];

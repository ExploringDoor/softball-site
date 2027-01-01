// PLAYER PAGES. No 2026-27 player statistics are published anywhere: MaxPreps reads "Player Stats Not Entered".
// The only printed lines for current players are from the 2026 state final (Cal-Hi Sports, March 15, 2026).
// Everyone else gets the number tile and the team's results.
const FINAL = { date: "2026-03-14", opp: "Salesian", site: "N", res: "W 78-70", note: "CIF State Open Division final, Golden 1 Center" };
const SRC = "The line from the 2026 state final as Cal-Hi Sports printed it on March 15, 2026. No season statistics are published for 2025-26 or 2026-27.";

export const players = [
  { name: "JJ Sati-Grier", photo: "", notes: ["11 points and 10 assists in the 2026 CIF State Open Division final as a sophomore."], seasons: [], log: [{ ...FINAL, pts: 11, ast: 10 }], logTitle: "From the 2026 state final", source: SRC },
  { name: "Jordan Mize", photo: "", notes: ["11 points in the 2026 CIF State Open Division final as a sophomore."], seasons: [], log: [{ ...FINAL, pts: 11 }], logTitle: "From the 2026 state final", source: SRC },
  { name: "Josh Lowery", photo: "", notes: ["Six points in the 2026 CIF State Open Division final as a sophomore."], seasons: [], log: [{ ...FINAL, pts: 6 }], logTitle: "From the 2026 state final", source: SRC },
];

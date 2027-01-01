// RETIRED NUMBERS (the "who wore it" page of the kit, used for the two numbers the school has retired)
// Both went up in December 2026. Sources: NBA.com, December 13, 2026 (No. 24, "the first
// basketball number retired in school history") and Yardbarker, December 23, 2026 (No. 2).
// The scores of those two nights are in schedule.js.

export const jerseysTitle = "Retired Numbers";
export const jerseysIntro = "Don Bosco Prep has retired two basketball numbers. Both went up in December 2026.";

export const jerseys = {
  "2": [{ name: "Dylan Harper", years: "Class of 2024", note: "Retired December 22, 2026, the night of a 60-25 win over Passaic. The program's scoring leader, per Yardbarker, and the second pick of the 2025 NBA draft" }],
  "24": [{ name: "Ron Harper Jr.", years: "Class of 2018", note: "Retired December 12, 2026, at the home opener, a 70-44 win over Our Lady of Lourdes. The first basketball number the school retired, per NBA.com" }],
};

// date, classOf, opp and text are read by the home page block (src/home/Signature.jsx).
export const retired = [
  { num: "24", name: "Ron Harper Jr.", year: 2026, date: "2026-12-12", classOf: 2018, opp: "Our Lady of Lourdes (N.Y.)",
    text: "The first basketball number the school has retired, per NBA.com. It went up at the home opener, the day after he won the NBA Cup with the Boston Celtics." },
  { num: "2", name: "Dylan Harper", year: 2026, date: "2026-12-22", classOf: 2024, opp: "Passaic",
    text: "The program's scoring leader, per Yardbarker, and the second pick of the 2025 NBA draft. Spurs teammates Victor Wembanyama, Stephon Castle and Tobias Harris were in the gym." },
];
export const retiredSource = "NBA.com, December 13, 2026, and Yardbarker, December 23, 2026.";

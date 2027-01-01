// PHOTO SETS. Every picture comes from pictures.js, where its caption and credit are typed once.
// The first set belongs to the 2005 state title (same year and level as in titles.js), so its
// banner opens the picture and the Championships page shows it under "Title nights".
import { pics } from "./pictures.js";

export const sets = [
  { id: "state-2005", title: "2005 state final", season: "2004-05", year: 2005, level: "state",
    sub: "Beat Central 78-44 at the Ryan Center, March 13, 2005", photos: [pics.final2005] },
  { id: "mazzulla-celtics", title: "Joe Mazzulla '06, Boston Celtics",
    sub: "Head coach since Feb. 16, 2023. NBA champion in 2024, NBA Coach of the Year for 2025-26", photos: [pics.mazzullaBench, pics.mazzulla, pics.mazzullaHuddle] },
  { id: "billy-baron", title: "Billy Baron '09",
    sub: "Three state titles, then Rhode Island, Canisius and ten pro seasons in Europe", photos: [pics.baronRhody, pics.baronEskisehir, pics.baron, pics.baronZvezda2, pics.baronZvezda4] },
  { id: "ricky-ledo", title: "Ricky Ledo",
    sub: "Two years at Hendricken, 31 points in the 2009 state final, then the NBA and Europe", photos: [pics.ledo3, pics.ledo2, pics.ledo] },
  { id: "more-hawks", title: "More Hawks, and the building where the finals are played",
    sub: "", photos: [pics.malone, pics.justinStaff, pics.baldelli, pics.ryanCenter] },
];

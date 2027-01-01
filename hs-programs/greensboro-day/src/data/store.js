// TEAM STORE (sample)
// A demo of what a program store looks like. Every item here is made up and the
// page says so. Nothing can be bought on a sample site.
//   id, name, price (whole dollars), sizes ([] for one size), note (optional)
//   kind   the drawing beside it: "tee", "hoodie", "zip", "shorts", "hat" or "decal"
//   tone   its color: "team" (left out it is this), "deep" for the darker step, "spark" for the second color

export const storeItems = [
  { id: "tee", kind: "tee", name: "Warm up tee", price: 22, sizes: ["S", "M", "L", "XL", "2XL"], note: "Soft cotton, letters on the front." },
  { id: "hoodie", kind: "hoodie", tone: "deep", name: "Gym hoodie", price: 48, sizes: ["S", "M", "L", "XL", "2XL"], note: "Heavyweight, letters on the chest." },
  { id: "quarter-zip", kind: "zip", name: "Coaches quarter zip", price: 55, sizes: ["S", "M", "L", "XL"], note: "" },
  { id: "shorts", kind: "shorts", tone: "deep", name: "Practice shorts", price: 28, sizes: ["S", "M", "L", "XL"], note: "" },
  { id: "hat", kind: "hat", name: "Knit hat", price: 18, sizes: [], note: "One size." },
  { id: "decal", kind: "decal", tone: "spark", name: "Car decal", price: 6, sizes: [], note: "" },
];

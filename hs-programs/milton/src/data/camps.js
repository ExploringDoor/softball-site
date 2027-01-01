// CAMPS AND CLINICS
// campsReal: true ONLY when the program has posted these dates and prices itself.
// With false the page is labelled Sample and says so. Either way the sign
// up flow on this sample site sends nothing and takes no card.
//   id, name, dates, time, ages, price (whole dollars, 0 for free), where, spots (optional), note (optional)
// SAMPLE sessions: the program's real camps are on a site that could not be read, so nothing here is claimed as real.

export const campsReal = false;

export const camps = [
  { id: "summer-1", name: "Summer Camp, Week 1", dates: "June 21 to 24, 2027", time: "9:00 AM to 12:00 PM", ages: "Grades 3 to 5", price: 120, where: "Milton High School", spots: 60 },
  { id: "summer-2", name: "Summer Camp, Week 2", dates: "June 28 to July 1, 2027", time: "9:00 AM to 12:00 PM", ages: "Grades 6 to 8", price: 120, where: "Milton High School", spots: 60 },
  { id: "shooting", name: "Shooting Clinic", dates: "July 10, 2027", time: "10:00 AM to 1:00 PM", ages: "Grades 5 to 9", price: 45, where: "Milton High School", spots: 40 },
  { id: "fall", name: "Fall Skills Nights", dates: "Four Mondays in October 2027", time: "6:30 PM to 8:00 PM", ages: "Grades 4 to 8", price: 80, where: "Milton High School" },
];

// T shirt sizes offered at sign up. [] hides the question.
export const shirtSizes = ["Youth M", "Youth L", "Adult S", "Adult M", "Adult L", "Adult XL"];
// Shown above the list. "" to drop it.
export const campsIntro = "A sample of how camp sign up can work here. The program's own camp dates and prices are not listed on this page.";

// CAMPS AND CLINICS
// Green Knights Sports Camps (gksportscamps.com) is the program's own camp, founded by Coach Shea.
// Its site still shows the 2026 sessions: 2027 dates had not been posted on January 1, 2027. So the
// page is labelled Sample (campsReal false) and shows the pattern of the two basketball camps, with
// the ages and prices the camp site printed for 2026. The sign up flow sends nothing and takes no card.
export const campsReal = false;

export const camps = [
  { id: "summer-ncaa", name: "Green Knights Basketball Camp, younger session", dates: "Eight days in late June (2026: June 22 to July 1)", time: "8:30 AM to 11:30 AM", ages: "Ages 6 to 11", price: 250, where: "Notre Dame High School" },
  { id: "summer-nba", name: "Green Knights Basketball Camp, older session", dates: "Eight days in late June (2026: June 22 to July 1)", time: "12:00 PM to 3:00 PM", ages: "Ages 12 to 16", price: 250, where: "Notre Dame High School" },
  { id: "preseason-58", name: "Pre-Season Basketball Camp, grades 5 to 8", dates: "Four evenings before the season (listed as November 20 to 23)", time: "5:00 PM to 7:00 PM", ages: "Grades 5 to 8", price: 150, where: "Notre Dame gym" },
  { id: "preseason-912", name: "Pre-Season Basketball Camp, grades 9 to 12", dates: "Four evenings before the season (listed as November 20 to 23)", time: "7:00 PM to 9:00 PM", ages: "Grades 9 to 12", price: 150, where: "Notre Dame gym" },
];

export const shirtSizes = ["Youth M", "Youth L", "Adult S", "Adult M", "Adult L", "Adult XL"];
export const campsIntro = "Green Knights Sports Camps is the program's own camp, run by the Notre Dame varsity staff. Ages, times and prices below are the ones its site printed for 2026. The 2027 dates had not been posted on January 1, 2027.";
// The line beside the word Sample under the list. The kit's own line says the sessions are made up, which is not
// true here: ages, times and prices are the camp's own from 2026. Only the sign up is a sample.
export const campsSampleLine = "The sessions follow the camp's own 2026 listing. The 2027 dates are not posted yet, and this sign up is a demonstration.";

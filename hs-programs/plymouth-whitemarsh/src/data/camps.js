// CAMPS AND CLINICS
// lastCamps: the REAL sessions the program posted for 2026 on its camp site,
// pwhoops.com (dates, grades, times, prices as printed there). All have passed.
// camps: a clearly labelled SAMPLE sign up for 2027. The program had not posted
// 2027 dates when this site was built, so the 2027 dates below are made up.

export const lastCamps = [
  { name: "Summer Camp, Session I", dates: "June 22 to 25, 2026", time: "8:30 AM to 2:00 PM, Monday to Thursday", ages: "Boys and girls, grades 4 to 9 (ages 8 to 14)", price: "$230 per camper, $220 each for two or more children from one family", where: "Gym West and Gym North" },
  { name: "Summer Camp, Session II", dates: "July 27 to 30, 2026", time: "8:30 AM to 2:00 PM, Monday to Thursday", ages: "Boys and girls, grades 4 to 9 (ages 8 to 14)", price: "$230 per camper, $220 each for two or more children from one family", where: "Gym West and Gym North" },
  { name: "Fall Friday Night Clinics", dates: "Oct. 9, 16, 23, 30 and Nov. 6, 13, 2026", time: "6:15 PM to 7:45 PM", ages: "Boys and girls, grades 3 to 8", price: "$23 a session ($20 plus $3 in fees), one night or all six", where: "Gym West" },
];
export const lastCampsSource = { label: "pwhoops.com", url: "https://www.pwhoops.com/summer-camps.cfm" };
export const campFacts = [
  "Directed by head coach Jim Donofrio and assistant Chuck Moore, and run only by the boys basketball coaching staff.",
  "Started in the summer of 1999 with 28 campers on one court at the Fellowship House. At the high school since 2000.",
  "About 28 players to a gym and no more than eight campers to a coach.",
  "Current and former PW players coach the camp teams.",
  "Doors open at 8:00, lunch is at 11:30, and the snack bar is open every day.",
];

export const campsReal = false;

export const camps = [
  { id: "summer-1", name: "Summer Camp, Session I", dates: "Four days in late June 2027", time: "8:30 AM to 2:00 PM", ages: "Grades 4 to 9", price: 230, where: "Gym West" },
  { id: "summer-2", name: "Summer Camp, Session II", dates: "Four days in late July 2027", time: "8:30 AM to 2:00 PM", ages: "Grades 4 to 9", price: 230, where: "Gym West" },
  { id: "fall", name: "Fall Friday Night Clinic, one night", dates: "A Friday in October 2027", time: "6:15 PM to 7:45 PM", ages: "Grades 3 to 8", price: 23, where: "Gym West" },
];

export const shirtSizes = [];
export const campsIntro = "Run by the varsity coaching staff since 1999, with PW players as the camp coaches.";

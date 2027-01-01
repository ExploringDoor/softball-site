// PHOTO SETS. Every file was looked at before it was listed. Sources: the school's own archived
// pages, official college roster pages, Wikimedia Commons (author and license on each row).
// The school's current pictures sit on a host that bars automated reading, so there is no picture
// of this season's team, of a current player or of the 2015 and 2023 title nights yet.

const TONY = { from: "commons", author: "TonyTheTiger", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const CHC = "https://griffinathletics.com/sports/mens-basketball/roster/taylor-trevisan/1515";

export const sets = [
  {
    id: "gym-2000", title: "Birkenheuer Gymnasium", season: "2000-01",
    sub: "After the renovation finished in September 2000. The floor it replaced had been down since 1957",
    photos: [
      { src: "/photos/gym-2000-a.jpg", w: 1152, h: 864, alt: "Birkenheuer Gymnasium from the baseline, with SALESIANUM painted along the end line and navy and gold bleachers", caption: "The new floor, bleachers and baskets, fall 2000. The school's own picture", pos: "50% 60%" },
      { src: "/photos/gym-2000-b.jpg", w: 1152, h: 864, alt: "Birkenheuer Gymnasium from the stands, with the gold lane and Founded 1903 painted on the sideline", caption: "Founded 1903 on the sideline, fall 2000. The school's own picture", pos: "50% 60%" },
    ],
  },
  {
    id: "divincenzo", title: "Donte DiVincenzo, class of 2015",
    sub: "Two NCAA titles at Villanova, an NBA title with Milwaukee, No. 5 retired at Salesianum",
    photos: [
      { src: "/photos/alumni/divincenzo-villanova-2017.jpg", w: 800, h: 1200, alt: "Donte DiVincenzo in a navy Villanova uniform, number 10, stands on the court", caption: "Donte DiVincenzo for Villanova against DePaul, February 13, 2017", who: ["Donte DiVincenzo"], pos: "50% 15%", ...TONY, url: "https://commons.wikimedia.org/wiki/File:20170213_Villanova-Depaul_Donte_DiVincenzo_watches_free_throw.jpg" },
      { src: "/photos/alumni/divincenzo-knicks-2024.jpg", w: 500, h: 593, alt: "Donte DiVincenzo in a blue New York Knicks uniform", caption: "With the New York Knicks against Brooklyn, March 23, 2024", who: ["Donte DiVincenzo"], pos: "50% 20%", from: "commons", author: "Saggittarius A", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", url: "https://commons.wikimedia.org/wiki/File:Knicks_vs_Nets_(DiVincenzo_1).jpg" },
      { src: "/photos/alumni/divincenzo-villanova-shot-2017.jpg", w: 619, h: 1200, alt: "Donte DiVincenzo rises for a jump shot in a Villanova uniform", caption: "A jump shot against DePaul, February 13, 2017", who: ["Donte DiVincenzo"], pos: "50% 15%", ...TONY, url: "https://commons.wikimedia.org/wiki/File:20170213_Villanova-Depaul_Donte_Divencenzo.jpg" },
    ],
  },
  {
    id: "next-level", title: "Sals in college",
    sub: "Pictures from each player's own page on his college's site",
    photos: [
      { src: "/photos/alumni/baffone-delaware-1.jpg", w: 1200, h: 675, alt: "Brandon Baffone Jr. dribbles low in a white Delaware uniform", caption: "Brandon Baffone Jr. '23 for Delaware", who: ["Brandon Baffone Jr."], pos: "40% 25%", from: "college" },
      { src: "/photos/alumni/baffone-delaware-2.jpg", w: 1200, h: 675, alt: "Brandon Baffone Jr. brings the ball up in a gray Delaware uniform", caption: "Brandon Baffone Jr. '23 for Delaware", who: ["Brandon Baffone Jr."], pos: "70% 25%", from: "college" },
      { src: "/photos/alumni/molen-wpi-graphic.jpg", w: 1200, h: 675, alt: "A WPI graphic of Justin Molen shooting, with the words D3hoops.com Preseason All-America Third Team", caption: "WPI's own graphic for Justin Molen '22, D3hoops.com preseason third team All-American, October 2026", who: ["Justin Molen"], from: "college" },
      { src: "/photos/alumni/ethan-hinds-cua.jpg", w: 1200, h: 675, alt: "Ethan Hinds smiles as a teammate hugs him before a Catholic University game", caption: "Ethan Hinds '21 at Catholic University, February 2024", who: ["Ethan Hinds"], pos: "48% 30%", from: "college" },
    ],
  },
  {
    id: "coach-as-player", title: "The coach as a player",
    sub: "Taylor Trevisan '09 in his graduate season at Chestnut Hill College, 2013-14",
    photos: [
      { src: "/photos/coach/trevisan-chc-2.jpg", w: 750, h: 520, alt: "Taylor Trevisan, in a gold Chestnut Hill jersey with the number 14, brings the ball up the floor", caption: "Taylor Trevisan '09 playing for Chestnut Hill College in 2013-14", who: ["Taylor Trevisan"], pos: "70% 20%", from: "college", url: CHC },
      { src: "/photos/coach/trevisan-chc-1.jpg", w: 750, h: 520, alt: "Taylor Trevisan goes to the basket against two defenders", caption: "Playing for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "50% 30%", from: "college", url: CHC },
      { src: "/photos/coach/trevisan-chc-6.jpg", w: 750, h: 520, alt: "Taylor Trevisan reaches back for a layup past a defender", caption: "Playing for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "30% 40%", from: "college", url: CHC },
      { src: "/photos/coach/trevisan-chc-8.jpg", w: 750, h: 520, alt: "Taylor Trevisan passes around a defender in front of a full gym", caption: "Playing for Chestnut Hill College, 2013-14", who: ["Taylor Trevisan"], pos: "50% 40%", from: "college", url: CHC },
    ],
  },
  {
    id: "places", title: "Where it happened",
    sub: "The school, the Palestra and the Bob Carpenter Center",
    photos: [
      { src: "/photos/bob-carpenter-center.jpg", w: 1200, h: 675, alt: "The inside of the Bob Carpenter Center at the University of Delaware, with blue seats and the court set for basketball", caption: "The Bob Carpenter Center, Newark, Delaware, where the Sals won the 2014 and 2023 state finals", from: "commons", author: "Michael Greiner", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", url: "https://commons.wikimedia.org/wiki/File:Bob_Carpenter_Center,_University_of_Delaware.jpg" },
      { src: "/photos/palestra-2016.jpg", w: 1200, h: 800, alt: "The inside of the Palestra in Philadelphia, empty, with its arched roof and skylights", caption: "The Palestra in 2016. The Sals played a league final here in 1937 and came back in 2025", from: "commons", author: "Peetlesnumber1", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Palestra_2016.jpg" },
      { src: "/photos/palestra-outside-2024.jpg", w: 1200, h: 675, alt: "The brick front of the Palestra in Philadelphia behind bare trees", caption: "The Palestra from outside, March 2024", from: "commons", author: "ajay_suresh", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", url: "https://commons.wikimedia.org/wiki/File:The_Palestra_-_UPenn_(53590492479).jpg" },
      { src: "/photos/palestra-1927.jpg", w: 1200, h: 976, alt: "The inside of the Palestra in 1927, empty, with its arched steel roof", caption: "The Palestra in 1927, the year it opened", from: "commons", author: "University of Pennsylvania", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Palestra1927.jpg" },
      { src: "/photos/school-entrance-2007.jpg", w: 1200, h: 900, alt: "The front entrance of Salesianum School at 18th and Broom", caption: "Salesianum School, 18th and Broom, May 2007", from: "commons", author: "Grenavitar", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Salesianum_front_entrance,_May_2007.jpg" },
      { src: "/photos/school-sign-2007.jpg", w: 1200, h: 900, alt: "The Salesianum School sign on the front lawn, with yellow flowers around it", caption: "The front sign, May 2007", from: "commons", author: "Grenavitar", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Salesianum_front_sign,_May_2007.jpg" },
      { src: "/photos/school-1910.jpg", w: 500, h: 357, alt: "The first Salesianum school building at 8th and West Streets in Wilmington, about 1910", caption: "The first school at 8th and West Streets, about 1910", from: "commons", author: "Fr. Vincent Kowalewski, OSFS", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Original_Salesianum_-_8th_and_West_Streets.jpg" },
    ],
  },
];

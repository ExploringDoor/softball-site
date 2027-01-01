// ON THIS DATE. Written by _work/convert.py from the dated moments in research/data.json.
// The photo for March 3, 2026 is added by hand at the end of this file.

const list = [
  {"month": 3, "day": 25, "year": 2000, "text": "A freshman named LeBron James had 25 points in the state final. Dru Joyce III, another freshman, came off the bench and made all seven threes he took. The Irish beat Greeneview 73-55 and finished unbeaten.", "href": "/championships"},
  {"month": 3, "day": 24, "year": 2001, "text": "LeBron James went 11 for 14 with 10 rebounds in a 63-53 win over Miami East at Value City Arena.", "href": "/championships"},
  {"month": 3, "day": 21, "year": 2002, "text": "Romeo Travis had 18 points and 15 rebounds and LeBron James had 32 points in a 76-36 semifinal win over Poland. Two days later 18,375 people watched the final against Roger Bacon.", "href": "/championships"},
  {"month": 12, "day": 12, "year": 2002, "text": "LeBron James had 31 points, 13 rebounds and 6 assists as the Irish beat top-ranked Oak Hill Academy 65-45 at Cleveland State. The crowd was 11,523 and ESPN2 carried it.", "href": "/season-2002-03"},
  {"month": 1, "day": 4, "year": 2003, "text": "The Irish went to Los Angeles and beat No. 5 Mater Dei 64-58 on the UCLA floor.", "href": "/season-2002-03"},
  {"month": 1, "day": 14, "year": 2003, "text": "LeBron James scored 50 against Mentor with 11 threes, still on the Ohio record list for threes in a game.", "href": "/records"},
  {"month": 2, "day": 8, "year": 2003, "text": "LeBron James scored a career-high 52 in a 78-52 win over Westchester of Los Angeles in Trenton, New Jersey.", "href": "/records"},
  {"month": 2, "day": 24, "year": 2003, "text": "After a 90-43 win over Firestone, 3,500 people stayed at Rhodes Arena to watch the school retire the No. 23 jersey of a senior who still had the tournament to play.", "href": "/jerseys"},
  {"month": 3, "day": 22, "year": 2003, "text": "The Irish trailed Alter 19-14 at the half and won 40-36 in front of 18,454. James had 25 points and 11 rebounds. USA Today named them national champions.", "href": "/championships"},
  {"month": 3, "day": 28, "year": 2009, "text": "Daylen Harrison never came out of the game. He scored 21 as the Irish beat Thurgood Marshall 59-53 for their first title since 2003.", "href": "/championships"},
  {"month": 3, "day": 26, "year": 2011, "text": "The Irish went 11-9 in the regular season and were not ranked. Lorenzo Cugini had 15 points and 10 rebounds in the 57-46 final.", "href": "/championships"},
  {"month": 12, "day": 14, "year": 2013, "text": "LeBron James pledged $1 million to his old school in 2012. The gym reopened with his name on it, a full-size floor and 1,831 seats.", "href": "/history"},
  {"month": 3, "day": 5, "year": 2016, "text": "The Irish beat Coventry 85-52 at Canton Fieldhouse to start the run that ended in the state final.", "href": "/season-2015-16"},
  {"month": 3, "day": 23, "year": 2017, "text": "Jayvon Graves took the ball away and hit the winner in a 62-60 semifinal over Trotwood-Madison. Two days later he had 25 of the 45 points in the final.", "href": "/championships"},
  {"month": 3, "day": 24, "year": 2018, "text": "Lunden McDay scored 19 as the Irish beat Trotwood-Madison 60-51 for the eighth title of St. Vincent-St. Mary, more than any Ohio school had won.", "href": "/championships"},
  {"month": 3, "day": 21, "year": 2021, "text": "Malaki Branham scored 37 in the state final, 24 of them after halftime, and the Irish beat DeSales 72-50.", "href": "/championships"},
  {"month": 4, "day": 7, "year": 2021, "text": "Malaki Branham was named Ohio Mr. Basketball, the fourth time the award went to St. Vincent-St. Mary. No school has more.", "href": "/honors"},
  {"month": 3, "day": 20, "year": 2022, "text": "Sencire Harris had 17 points and 7 assists and the Irish beat Gilmour Academy 63-35 at UD Arena. No Ohio boys program has ten OHSAA titles but this one.", "href": "/championships"},
  {"month": 7, "day": 24, "year": 2022, "text": "The school named the floor of LeBron James Arena for Dru Joyce, who had 441 wins at the time.", "href": "/coach"},
  {"month": 1, "day": 23, "year": 2026, "text": "Fourteen points short at tipoff, DeCarlo Prince got there at the free throw line in a 58-51 win over Archbishop Hoban at the University of Akron.", "href": "/thousand"},
  {"month": 2, "day": 19, "year": 2026, "text": "DeCarlo Prince scored 32 on senior night with nine threes against Canton Central Catholic.", "href": "/records"},
  {"month": 3, "day": 3, "year": 2026, "text": "A 79-45 district semifinal win over Buckeye was the 500th of Dru Joyce's career. The school put it up on the scoreboard that night.", "href": "/coach"},
  {"month": 12, "day": 19, "year": 2026, "text": "The Irish beat IMG Academy 65-56 at the Holiday Hoopla in Columbus.", "href": "/schedule"},
  {"month": 3, "day": 25, "year": 2017, "text": "State champions: a 45-30 win over Wauseon in the Division II final.", "href": "/championships"},
];

const PHOTOS = {
  "3-3-2026": { src: "/photos/500-n23.jpg", w: 1600, h: 1067, alt: "The team celebrates beside Dru Joyce and a framed jersey that reads Coach Dru, 500 career wins", caption: "March 3, 2026: the team and Coach Dru Joyce after win 500", who: ["Dru Joyce"] },
  "2-24-2003": { src: "/photos/rhodes-arena.jpg", w: 1200, h: 900, alt: "The brick front of the James A. Rhodes Arena at the University of Akron under a blue sky", caption: "Rhodes Arena at the University of Akron, pictured in 2019", from: "commons", author: "Cards84664", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:James_A._Rhodes_Arena%2C_2019.jpg" },
};
export const moments = list.map((m) => (PHOTOS[`${m.month}-${m.day}-${m.year}`] ? { ...m, photo: PHOTOS[`${m.month}-${m.day}-${m.year}`] } : m));

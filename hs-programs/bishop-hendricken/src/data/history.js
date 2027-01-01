// PROGRAM HISTORY. Every line is from research/data.json (moments, timeline, seasons, titles).
import { pics } from "./pictures.js";

export const historyIntro = "Sixty six seasons, six head coaches and 21 state championships. The league record is known for every one of those seasons, back to the first game in 1960-61.";

export const eras = [
  { years: "1960 to 1967", title: "The first teams", text: [
      "Bishop Hendricken High School opened in 1959 on the old Morris family farm in Warwick with about 350 students. Basketball joined the Interscholastic League a year later and went 3-11 under Lou Santiano.",
      "Within seven seasons the program was playing for a state title. Alfred Berard's 1967 team reached the final and lost it by a point.",
    ], points: [
      { year: "1960-61", text: "First league season, 3-11 under Lou Santiano." },
      { year: 1965, text: "First state tournament game, a 71-60 win over Central Falls, and the first All State player, Michael Creedon." },
      { year: 1967, text: "First state final: South Kingstown 54, Hendricken 53. Ray Pepin takes over that fall." },
    ] },
  { years: "1967 to 1984", title: "Ray Pepin builds it", text: [
      "Ray Pepin coached 17 seasons and went 209-61 in league games. His teams played in seven straight state finals from 1978 to 1984 and won three of them, starting with the 22-0 league season of 1978-79 that ended with the state and New England titles.",
      "He left in 1984 to be head coach and athletic director at Stonehill College, where one of his players would be a Hendricken guard named Jamal Gomes. The gym built in the late 1990s carries his name.",
    ], points: [
      { year: "1970 to 1971", text: "Families and alumni raise a campaign to save the school, and the Christian Brothers take over." },
      { year: "Feb. 8, 1972", text: "Frank Bradley scores 47 against Cranston East, a school record that stood alone for 51 years." },
      { year: 1978, text: "A 58-56 win over Pilgrim in three overtimes in the state semifinal, then a loss to Central in the final." },
      { year: 1979, text: "22-0 in the league, the first state title (66-55 over Pilgrim) and the New England championship." },
      { year: 1981, text: "Second state title, 57-49 over Hope." },
      { year: 1983, text: "A 54-53 semifinal win over La Salle, then the third title in five years, 54-49 over Classical." },
    ] },
  { years: "1984 to 2000", title: "Sixteen seasons, sixteen playoff trips", text: [
      "Steve Ceseretti took over in 1984-85 and made the playoffs in every one of his 16 seasons, going 212-62 in league games with state titles in 1989, 1995 and 1997.",
      "The 1989 champions, who beat Central 84-45 in the final, had a player on the roster who would score 652 points two years later and come back to coach.",
    ], points: [
      { year: 1989, text: "A 91-86 semifinal win over La Salle, then 84-45 over Central in the final. Jamal Gomes is on that team." },
      { year: 1991, text: "Gomes scores 652 points, still the school season record. The team goes 18-0 in the league and loses the semifinal to Rogers 60-59 in overtime." },
      { year: 1995, text: "State champions again, 69-68 over Hope in overtime." },
      { year: 1997, text: "17-0 in the division and a sixth state title, 51-41 over South Kingstown." },
      { year: "1997 to 1999", text: "The 16,000 square foot Ray Pepin Gymnasium is built." },
    ] },
  { years: "2000 to 2010", title: "Seven in a row", photo: pics.final2005, text: [
      "Jamal Gomes, class of 1991, became the sixth head coach two weeks into the 2000-01 season, at age 25. His fourth team won the state title. So did the next six.",
      "From 2004 to 2010 Hendricken won seven straight state championships, matching the state record Central set from 1969 to 1975. Across the first six of those seasons the Hawks went 98-8 in league games.",
    ], points: [
      { year: 2004, text: "Led by Jimmy Baron, a 71-48 win over Mount Pleasant starts the run." },
      { year: "March 12, 2006", text: "Joe Mazzulla makes the winning shot to beat Cranston West 71-69, in the last high school game he plays." },
      { year: 2007, text: "Four in a row. David Rufful has 19 points and 12 rebounds against Hope and is tournament MVP." },
      { year: "March 9, 2008", text: "Overtime against Woonsocket, 67-64. Billy Baron scores 26." },
      { year: "March 14, 2009", text: "Sophomore Ricky Ledo scores 31 and Billy Baron 25 in a 94-76 final over Mount Pleasant." },
      { year: "March 13, 2010", text: "Seven straight, 72-49 over North Kingstown." },
    ] },
  { years: "2011 to 2023", title: "Eight more banners", photo: pics.ryanCenter, text: [
      "The 2014 team beat Central 50-35 for title number 14. Then came three in a row from 2016 to 2018, all at the Ryan Center, and four more from 2020 to 2023, the first of them by declaration when the 2020 tournament was stopped.",
      "On Dec. 18, 2018 the floor inside Ray Pepin Gymnasium was named Jamal Gomes '91 Court. Two names now share one building: the coach who won the first three titles, and the player he later coached in college, who came home and won fifteen.",
    ], points: [
      { year: "March 13, 2016", text: "Down nine to La Salle early in the second half, a 17-0 run and a 62-57 win." },
      { year: "March 19, 2017", text: "Down 12 to Shea, then a 66-55 win, the 18th victory in a row." },
      { year: "March 11, 2018", text: "Down 11 at the half to Mount Pleasant, then 69-61." },
      { year: "March 8, 2020", text: "Sebastian Thomas scores 17 of his 32 in the last 3:28 to win the Division I final. One state tournament game later, play is stopped." },
      { year: "March 13, 2022", text: "Two one possession wins in two days: La Salle at the buzzer, then Classical in overtime." },
      { year: "Feb. 12, 2023", text: "Azmar Abdullah ties the 51 year old record with 47 points and 10 threes." },
      { year: "March 12, 2023", text: "Title 21, 67-61 over La Salle." },
    ] },
  { years: "2023 to today", title: "Hawks on NBA benches", photo: pics.mazzullaHuddle, text: [
      "Former Hendricken student Michael Malone won the NBA championship with Denver in 2023. Joe Mazzulla, class of 2006, won it with Boston a year later and was named NBA Coach of the Year for 2025-26.",
      "On the floor, the Hawks played for both the division and state titles in 2025 and reached the state Final Four in 2026.",
    ], points: [
      { year: 2025, text: "Division and state finals, both lost to La Salle. Coach Gomes wins his 500th game, per his camp site." },
      { year: "Feb. 13, 2026", text: "Mazzulla speaks to the student body and says walking into the Hendricken gym, with all its banners and names, feels like walking into TD Garden." },
      { year: "March 14, 2026", text: "Deion Ellis-Cipriano scores 38 in a 71-68 overtime loss to Central in the state semifinal." },
      { year: "Dec. 21, 2026", text: "Senior Michael D'Ambra reaches 1,000 career points at South Kingstown." },
    ] },
];

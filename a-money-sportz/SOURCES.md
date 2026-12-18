# A-Money Sportz demo: sources

Everything was read on December 18, 2026 with plain `curl` requests, about one a second. No site refused a request.

## Club facts

| Fact group | Source |
| --- | --- |
| Club name, phone, email, address, Facebook link, "Home of the A-Money All Starz" | https://amoneysportz.com/ and https://amoneysportz.com/contact.do |
| Winter 2026/2027 notes: winter break December 23 to January 3, "missed tryouts" K to 12 openings, holiday camp registration open | https://amoneysportz.com/ (home page notices) |
| Team list (boys and girls), coach of each team, practice gym, practice days and times, games on December 18 to 20 | Each team page, https://amoneysportz.com/aau.do?team_id=174 through 227. The `src` number on every team in `js/data.js` is that page's team_id. |
| Reminders (arrive 15 minutes early, 30 for games, tell your coach) | Same team pages, "Team News" block |
| Gym names and addresses (A-Money Sportz, Parsippany PAL, JCC MetroWest, Hoop Heaven Whippany, Gill St. Bernard's, Wayne PAL, Open Gyms Oakland) | Same team pages. JCC MetroWest zip code 07052 added from the JCC's public address. |
| Coaches and bios (14 coaches). Bios are rewritten shorter, facts unchanged. | https://amoneysportz.com/coaches.do |
| About text and beliefs | https://amoneysportz.com/about.do |
| Founded 2008, started with 2 teams and 17 kids, where the name comes from, pressing style of play | Youth1 Basketball articles from October 2012, reprinted on https://amoneysportz.com/press.do |
| Best of Whippany, 14 years in a row, 2025, Business Hall of Fame. First award 2012. | https://amoneysportz.com/ (award block and image) and https://amoneysportz.com/press.do |
| Directions | https://amoneysportz.com/directions.do |
| Private lesson skills and prices ($100 an hour private, $60 an hour group of 2 to 4) | https://amoneysportz.com/lessons.do |
| Birthday party packages ($600 and $850), sports list, arcade room | Flyer image on https://amoneysportz.com/parties.do |
| Tryout format, grade groups and times, $795 cost, $85 uniform fee, tryout fee, what tuition includes, what to bring | https://www.amoneysportz.com/pdf/Fall-AAU-Tryouts.pdf and https://www.amoneysportz.com/pdf/Spring-AAU-Tryouts.pdf |
| Fields on the sample sign up form and the release wording | https://www.amoneysportz.com/pdf/tryout_registration_form.pdf |
| Summer camp 2027: 11 sessions, hours, ages 5 to 16, prices, typical day, early drop off and late pick up, Jr. NBA weeks, camp credit only | https://www.amoneysportz.com/pdf/2027-summer-camp.pdf |
| Holiday Break Skills Camp: dates, hours, prices | https://www.amoneysportz.com/pdf/holiday-break-skills-camp.pdf |
| Refund summary on the Tryouts page | https://amoneysportz.com/ (policy block) |
| Parent quotes (three short lines) | https://amoneysportz.com/testimonials.do |

## Images

| File | Source |
| --- | --- |
| `img/logo.png`, `img/logo-white.jpg`, `img/icon.png` | Club logo, taken from inside the 2027 summer camp brochure PDF. The white background was made see-through for `logo.png`. |
| `img/gym.jpg` | Gym photo from inside the same brochure PDF |
| `img/teams/g1.jpg` to `g40.jpg` | Home page gallery, https://amoneysportz.com/img/carousel/1.jpg to 40.jpg. Numbers 25 (a repeat), 29 and 35 (close ups of individual children) were left out. Shown whole, never cropped. |
| `img/best-of-whippany.jpg` | https://amoneysportz.com/img/BestOfWhipp.jpg |
| `img/birthday-flyer.jpg` | https://amoneysportz.com/img/Birthday_Flyer-page.jpg, made smaller, shown whole |

## Checked elsewhere

- Web search for public rosters (Exposure Events, Zero Gravity, Hoop Group): nothing found for A-Money teams.
- https://jewishlink.news/jcc-metrowest-announces-multi-year-partnership-with-amoney-sportz/ (2016 article): confirms the JCC MetroWest tie at 760 Northfield Avenue, West Orange. Not otherwise used.

## Could not confirm, so left out

- **Rosters.** No roster is public on the club site or in any directory found. `players` in `js/data.js` is empty. Every team page says "Roster posts here" and the recruiting board says it is empty on purpose.
- **Grade of each team.** Team pages show only a name (Thunder, Liberty and so on). No grade is posted, so the team finder sorts by boys or girls, name, gym, coach and practice night, and says so.
- **Commits or placements.** None published. No commits page was built.
- **Spring 2027 tryout dates.** Not posted. The Tryouts page shows the Fall 2026 and Spring 2026 formats, labeled as past.
- **Coach photos.** The club's Coaches page has none.
- **Coach phone numbers and personal emails.** They are on the club's team pages. Left off the demo on purpose. Team pages point to Coach Marc's published number instead.
- **Payment details and the mailing address for checks** (a home address, Venmo and Zelle handles on the club's forms). Left out on purpose.
- **Dues for the current winter season.** The $795 figure is from the Fall 2026 and Spring 2026 flyers. The page says where it comes from.
- **Clinics and leagues.** The home page mentions clinics and leagues in a sentence, with no dates, prices or details. No page was built for them.
- **Names of players in the 2012 press articles.** Left out.
- **Jr. NBA logo.** Not used. The words "Jr. NBA week" appear because the brochure labels three sessions that way.

## Things on the club's own site that do not agree

- Boys menu lists a team called "VIOLET" (team_id 225) with the same coach, practice slot and game time as the girls team "Violet" (team_id 223). Treated as a repeat and left out, so the demo shows 50 teams (34 boys, 16 girls), not 51.
- Coach spelled "Mike Lambusta" on the Coaches page and "Mike Lambustia" on team pages. "Mike Roberts" on the Coaches page and "Michael Roberts" on team pages. The Coaches page spelling is used.
- Tryout fee is $25 on the Spring 2026 flyer and $30 on the Fall 2026 flyer and on the registration form. $30 is used.
- The "Spring Tryouts" button on the home page still opens the Spring 2026 flyer (February 15).
- Twelve team pages still carry a "weekend of 11/11-11/13" note. Those dates are not a weekend in 2026.
- The refund policy block is headed "2026" but talks about "Summer 2025".
- The Press page stops at the 2014 award. The home page shows the 2025 award.
- Coach Marc's bio names different NBA teams for the same players on the Coaches page and in the camp brochure.
- Coach Tessa Lozner's bio reads as written while she was a high school senior ("this spring", "next year at Tufts"). It may be several seasons old. Her entry is kept short and neutral.

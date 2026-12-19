# All Net Shooting Lab demo: sources

Checked December 18, 2026. Every fact about the lab comes from the lab's own site or the public pages listed below. Where the lab has not said something, the site says so. A few parts are made up to show how a feature could work. Each one is listed here and carries a visible Sample tag on its page.

## Sample parts (made up, and where each label sits)

- Every page: the strip above the header reads "Sample site. Not the lab's live site." and the footer line ends "Parts made up to show a feature are tagged Sample."
- `js/data-sample.js` is the one file of invented data. Its first line says so. It holds the start times that are taken, the 26 sample members, the sample member's numbers and the sample door log.
- Book a bay (`book.html`): the start times and which bays are taken. Label: the Sample tag in the page head and the dashed sentence above the tool. The hours, the five bays and the session lengths on that page are the lab's own.
- Door pass (`pass.html`): the pass and its code drawing. Label: the Sample tag beside the heading, the word SAMPLE inside the code drawing, the caption under it and the dashed sentence under the card.
- Sample day (`sample.html`): everything on the page, every name (all with the last name Sample), number, booking and door line. Label: the Sample tag in the page head, the dashed sentence above the first name, "Sample" in the bays and door status lines, and the face caption "Sample member. Not a real person."
- Team rentals (`team-rentals.html`): the team request form. Nothing is sent. Label: the Sample tag in the page head, the dashed sentence on the form and the Sample tag on the end panel.
- The cap page (`cap.html`): the starting slider numbers. Label: the dashed Sample line under the sliders, which says they are placeholders and not a forecast.
- The pre-sign up form (`pre-sign-up.html`): the lab's own questions, but nothing is sent. Label: the dashed "Sample form" line at the top of the form.
- Pictures: see Images below. Every concept picture and every face is made up and carries its label.

## The lab's own site (all facility facts)

- Home page: https://www.allnetlab.com/
- Pre-sign up page: https://www.allnetlab.com/pre-sign-up

From the home page:
- What it is: membership based basketball training facility in the Stanwood area, scheduled Dr Dish shooting machines.
- "up to 1,200 high-quality shots in just one hour, something that would take 3 to 5 hours to accomplish alone in a traditional gym". Also "A typical player can get 1,200 shots in 1 Hour!"
- Membership levels: 1 reservation a week 45 min, 2 a week 45 min, unlimited daily access 1 hr per day.
- Small group training is 2 to 4 players. Training costs extra and is discounted for monthly shooting members. Unlimited members get discounted training rates.
- Every membership includes: Dr Dish player profile with stat tracking, light strength equipment, agility and footwork training space, ball handling stations, heavy ball training tools, open gyms, discounted training. Available before or after booked sessions.
- Access: booked on an online platform, one-time orientation, QR code sent to the phone unlocks the door, "No front desk. No waiting. No hassle."
- Session guidelines: standard members 45 minutes, unlimited members up to 1 hour per day.
- Layout: one half is five height adjustable hoops, each reservable, new Dr Dish machines, stat tracking, space beyond the high school three point line. Other half: full half court, two side hoops, small group training, team rentals, warm ups. "simple time guidelines can be added" if crowded.
- Training: personal training with select qualified trainers, small groups of 2 to 4, choose trainers and weekly slots, large weekend group clinics at discounted rates, Biddy Ball for ages 3+, skill clinics on select weekends, lower hoops.
- Location: downtown Stanwood, "Private, safe, and plentiful parking". No street address published.
- Planned hours: school year weekdays 1:00 PM to 10:00 PM, non-school days 7:00 AM to 10:00 PM, weekends 7:00 AM to 10:00 PM. Mornings may be adjusted.
- Safety: 24/7 cameras, member only with no walk ins, orientation and liability waivers, 15 and under with an adult, respect the facility.
- Founding angle: "Early sign-ups will receive priority access when we open", "Membership will be capped once capacity is reached", "Founding members will receive first access when we open", no payment needed.
- Quote used: "Imagine the impact on young athletes in Stanwood."

From the pre-sign up page (form header says "All prices subject to change"):
- Shooting: 1 a week $100 to $115/mo. 2 a week $115 to $130/mo. Unlimited, up to 1 reservation per day, $165 to $175/mo.
- Training: small group 1x a week (4 trainings/month) $150 to $180/mo. 2x a week (8 trainings/month) $300 to $360/mo. Individual $85 to $125 a session.
- Combos: unlimited shooting + 1 training a week $275 to $325/mo. + 2 trainings a week $350 to $400/mo.
- Ideas asked about, not offers: sibling add on at 50% off, 3 guest passes, pay up front for the year discount.
- "Trainings Led by Former Division 1 standout, and Euro Pro Jared Stohl."
- "No Payment Required and you can confirm membership or change your Access level upon opening!"
- Team rentals: "Express interest in block booking options."
- For all skill levels, from youth to advanced. Team rentals: dedicated space for team practices, drills and strategy sessions.
- Every question on the sample form is one of the lab's own form questions, regrouped into five steps.

Images from the lab's site (in `img/`):
- `logo.png`, `logo-640.png`, `icon.png`, `og.jpg`: the lab's own logo, background removed so it sits on the site's charcoal.
- `their-plan.png`: the architectural plan the lab published on its home page, shown whole and uncropped. The drawn floor plan on The lab page follows it: five hoops on one wall, a hoop and two side hoops on the other, a room labeled "Weights, Speed/Agility, Heavy Ball, Workout Area", and an entry.

Made for this demo (no real person, place or product is shown):
- `img/concept/five-bays.jpg`, `bay.jpg`, `shooter-girl.jpg`, `shooter-boy.jpg`, `door.jpg`, `small-group.jpg`: concept pictures. Each one on the site carries the caption "Concept picture. The lab is not built yet." Used: shooter-girl on the home page, door on How it works, small-group on Training. five-bays, bay and shooter-boy are not used.
- `img/members/face-01.jpg` to `face-12.jpg` and `faces.jpg`: made up portraits. Only face-07 is shown, on the sample day, with the caption "Sample member. Not a real person."
- `img/icon-192.png` and `img/icon-512.png`: resizes of the lab's own `icon.png`, for the home screen.

Not used on purpose: the Dr Dish product and app images on the lab's site (Dr Dish's own marketing shots), a photo of a player on a machine in another gym, and a computer made picture of a workout room.

## Numbers the site works out (and how)

- 900 shots in a 45 minute session = 1,200 x 45/60.
- Shots a week (reps page): sessions x minutes x 1,200 an hour. Month = week x 4 (the lab's form counts 1x a week as 4 trainings a month). Year = week x 52. 1 or 2 sessions use the 45 minute memberships, 3 to 7 use Unlimited at up to 1 hour.
- Normal gym time: shots / 1,200 x 3 hours, to shots / 1,200 x 5 hours (the lab's 3 to 5 hour line).
- Dot picture on the home page: 1,200 dots. 240 marked = 1,200 / 5 hours. 400 marked = 1,200 / 3 hours. Dragging it: 1,200 / 60 = 20 shots a minute, so 240 shots is minute 12 and 400 shots is minute 20.
- Reps and cost page (`reps.html`): cost a session = the plan's monthly range / (sessions a week x 4). Cents a shot = the monthly range / shots a month. Example at 2 a week: $115 to $130 / 8 = $14.38 to $16.25 a session, / 7,200 shots = 1.6 to 1.8 cents a shot, / 6 hours = $19 to $22 an hour on the machine. 900 and 600 an hour are paces a visitor may pick, not lab figures.
- The road to 10,000 makes (`goal.html`): shots needed = goal x 100 / makes per 100, rounded up. Weeks = shots needed / shots a week, rounded up. Jared's mark on that page is his career rate, 336 / 754 = .446.
- Jared's threes: 754 / 126 games = 5.98, about six three point tries a game.
- Five spot test (`test.html`): 24 of 50 = .480, the fewest makes on 50 shots that reach his .478.
- Training: $37.50 to $45 a small group training = $150 / 4 and $180 / 4. The same at 2 a week: $300 / 8 and $360 / 8.
- Planned hours: 75 in a school week = 5 x 9 + 2 x 15. 105 in a no school week = 7 x 15.
- The cap page: bay minutes in a school week = 5 bays x (5 x 540 + 2 x 900) = 22,500, which is 500 sessions of 45 minutes. In a no school week = 5 bays x 7 x 900 = 31,500, which is 700 sessions of 45 minutes.

## Jared Stohl

- University of Portland player bio (high school record, freshman record 58 threes, 28 straight games with a three, 89 threes and third in the nation at .456 in 2008-09, nine threes and 33 points vs. San Francisco on 1/15/09, NCAA leader in three point percentage .478 in 2009-10, 10 threes vs. Idaho on 12/22/09 as a school and Chiles Center record, All-WCC honorable mention 2008-09 and 2009-10, Marysville-Pilchuck four year starter, two time WesCo Player of the Year, school's all time leading scorer): https://portlandpilots.com/sports/mens-basketball/roster/jared-stohl/1381
- Season and career totals (126 games, 1,401 points, 336 of 754 threes, .446; season lines; 31 starts in 32 games and 14.1 points as a senior): https://www.sports-reference.com/cbb/players/jared-stohl-1.html
- The Herald (Everett), "Athlete of the Week: Jared Stohl", Dec. 4, 2009 (father Eric played at Peninsula College, taught him from about second grade, hours of drills often with a ball feeding machine, 5 for 5 from three in the upset of UCLA at the 76 Classic): https://www.heraldnet.com/2009/12/04/athlete-of-the-week-jared-stohl/
- Pro career: "Jared Stohl signed with the Crailsheim Merlins of Germany" (Portland Pilots, Nov. 25, 2011): https://portlandpilots.com/news/2011/11/25/MBB_1125113612.aspx
- Signed a one year contract with Crailsheim on Aug. 19, 2011, Germany ProA, Aug. 2011 to June 2012, retired after the 2012 season: https://www.shamsports.com/player-profile?pid=1654
- Crailsheim Merlins played in ProA, Germany's second division, in 2011-12: https://en.wikipedia.org/wiki/Crailsheim_Merlins

## Could not confirm, so left out or softened

- Opening status. The pre-sign up page still reads "Construction Expected August 2026. Opening Expected October/November 2026." as of today, and the home page still speaks of the lab in the future tense. Web searches found no news story, Facebook page or Instagram page for the lab, and no report that it opened or slipped. The site therefore gives no opening date: it says the lab is not open yet and that the date posts here.
- Phone, email, street address, social pages: the lab publishes none. The site says so on the Pre-sign up page instead of having an empty Contact page.
- Jared's pro statistics in Germany. A search result showed ProBallers figures (28 games, 9 points a game) but the page itself refused the request, so the numbers are not on the site. Only the team, league and season are.
- Portland's bio calls 245 threes the program career record, but it was written before his senior year, and whether 336 still stands as the record was not checked. The site states the totals and calls the single game record "at the time".
- Whether Jared owns the lab. The lab's site only says trainings are led by him, so the site says he will lead training when it opens.
- The size of the member training discount, Biddy Ball and clinic prices and dates, and what kind of training is inside the combo packages: not published.
- Jared's club, D-1 Elite Washington, is not mentioned on the lab's site. The Coach Jared page names it from the sister demo's sources (`d1-elite-washington/SOURCES.md`): GuideStar lists Jared Stohl as Director of D-1 Elite (https://www.guidestar.org/profile/81-1722977), the club's About and Tryouts pages list the Director role and the teams from 4th grade up (https://www.d1elite.com/about, https://www.d1elite.com/tryouts), and its home gym is Marysville Pilchuck High School. No source was found for "Founder" or "AAU", so the page says Director only.
- No photo of Jared: the lab has not published one.

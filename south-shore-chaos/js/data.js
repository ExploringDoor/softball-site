/* South Shore Chaos sample site content. Everything here comes from the club's own public pages unless a field says sample. */
window.SSC = {
  club: {
    name: 'South Shore Chaos', sport: 'Girls travel softball', est: 2014, motto: 'Athletic and tough.',
    email: 'sschaos14@gmail.com', phone: '508-272-5608', phoneWho: 'Jason Connors',
    velocityEmail: 'southshorevelocity@gmail.com',
    facebook: 'https://www.facebook.com/southshorechaos', instagram: 'https://www.instagram.com/realsouthshorechaos/',
    season: '2026-27'
  },

  /* [id, w, h, caption, group] */
  gallery: [
    ['celebrate', 1400, 787, 'Chaos celebrates at home plate', 'Game day'],
    ['slide-home', 1400, 788, 'Head first into home', 'Game day'],
    ['program-bleachers', 1400, 787, 'Chaos program photo at the field', 'Program'],
    ['program-trip', 1348, 758, 'The Chaos program together', 'Program'],
    ['coaches-three', 1400, 787, 'Chaos coaches', 'Program'],
    ['pink-team-a', 1396, 785, 'Chaos in pink', 'Game day'],
    ['pink-team-c', 1400, 788, 'Chaos in pink', 'Game day'],
    ['pink-team-b', 1272, 716, 'Chaos in pink', 'Game day'],
    ['pink-dog', 1400, 788, 'Between games', 'Program'],
    ['corn-maze', 1334, 750, 'Team outing', 'Program'],
    ['outing', 1400, 787, 'Chaos outing', 'Program'],
    ['t-meltdown-14u', 1600, 1074, '14U Kempton, Spring Meltdown champions, Marshfield', 'Champions'],
    ['t-rebellion-14u', 1600, 847, '14U Kempton, Rebellion Invitational runners up, New Bedford', 'Champions'],
    ['t-redmen-rumble', 1599, 839, '10U Bryant, Redmen Rumble champions, Tewksbury', 'Champions'],
    ['t-meltdown-12u', 1515, 1064, '12U Connors, 2023 Spring Meltdown runners up', 'Champions'],
    ['t-heroes-14u', 1600, 1200, '14U CJR, Home Run for Heroes Memorial Day Invitational runners up, Taunton', 'Champions'],
    ['t-thinkpink-14u', 1170, 717, '14U CJR, Think Pink Invitational champions, Tewksbury', 'Champions'],
    ['t-summer-classic', 1170, 893, '10U Bryant, Summer Classic champions, Marshfield', 'Champions'],
    ['t-eddie-silvia', 1170, 626, '14U CJR, Eddie Silvia Memorial (16U) runners up, Dighton', 'Champions'],
    ['t-thunderstorm-14u', 1170, 1129, "14U '26, Thunderstorm Invitational champions, Rehoboth", 'Champions'],
    ['t-lake-george', 1200, 848, '10U Bryant, champions at Lake George, New York', 'Champions'],
    ['t-flyhigh-18u', 1599, 934, '18U Gauthier, Meghan Burnett "Fly High" champions, Wakefield', 'Champions'],
    ['t-flyhigh-14u', 1599, 809, '14U CJR, Meghan Burnett "Fly High" champions, Wakefield', 'Champions'],
    ['t-alzheimers-14u', 1171, 839, "14U '26, Alzheimer's Invitational champions, Tewksbury", 'Champions'],
    ['t-columbus-16u', 1266, 585, '16U CJR, Columbus Day Slam (18U) runners up', 'Champions'],
    ['t-leukemia-12u', 1170, 725, '12U Quinn, Leukemia / Lymphoma champions, Tewksbury', 'Champions'],
    ['t-halloween-12u', 798, 525, '12U King, Halloween Bash champions, Plainville', 'Champions'],
    ['t-halloween-14u', 1283, 839, '14U Connors, Halloween Bash runners up, Plainville', 'Champions'],
    ['y21-05', 700, 525, '2021 album', '2021'], ['y21-08', 700, 525, '2021 album', '2021'], ['y21-09', 700, 525, '2021 album', '2021'],
    ['y21-02', 700, 700, '2021 album', '2021'], ['y21-06', 700, 512, '2021 album', '2021'], ['y21-07', 700, 516, '2021 album', '2021'],
    ['y21-10', 700, 514, '2021 album', '2021'], ['y21-11', 700, 517, '2021 album', '2021'], ['y21-13', 700, 525, '2021 album', '2021'],
    ['y21-12', 700, 323, '2021 album', '2021'], ['y21-00', 480, 360, '2021 album', '2021'], ['y21-03', 480, 392, '2021 album', '2021'],
    ['y21-01', 480, 320, '2021 album', '2021'], ['y21-04', 525, 700, '2021 album', '2021']
  ],

  /* 16 teams exactly as the club lists them under "Teams 2026-2027". roster rows: [number, name]. sched rows: [date, event, place, result] */
  teams: [
    { id: '8u-futures-keddy', name: '8U Futures Keddy', age: '8U', level: 'Futures', head: 'Dave Keddy', staff: ['Katie Egan, assistant coach'],
      roster: [['1', 'Olive Matta'], ['2', 'Blake Ayer'], ['3', 'Victoria DaSilva'], ['6', 'Rose Sera'], ['7', 'Ariana Tanga'], ['9', 'Paisley Conlon'], ['10', 'Olivia Keddy'], ['15', 'Elodie Prince'], ['18', 'Willow Egan'], ['20', 'Halle Sera'], ['43', 'CiCi St. Ours'], ['62', 'Regan Gildea']],
      sched: [['2027-06-10', 'Eclipse Softball Battle in the Shadows', 'Cranston, RI'], ['2027-06-25', 'Eddie Silvia Tournament', 'North Dighton']] },
    { id: '10u-elite-connors', name: '10U Elite Connors', age: '10U', level: 'Elite', head: 'Jason Connors', headImg: 'jason-connors', staff: ['Jay Rainville, assistant coach', 'Keith Dupuis, assistant coach', 'Jon Ryan, assistant coach', 'Hanna Belleti, assistant coach', 'Kayla Connors, team admin'], photo: 'banner-10u',
      roster: [['1', 'Madeline Ryan'], ['4', 'Teagan Erlichman'], ['9', 'Gianna Toscano'], ['10', 'Ella Murphy'], ['11', 'Ainsley Ahlander'], ['13', 'Nora Dupuis'], ['15', 'Bree Faryniarz'], ['16', 'Johnna Sheehan'], ['21', 'Sydney Hughes'], ['26', 'Catalina Rainville'], ['66', 'Jocelyn Noyes'], ['87', 'Aubrey Berntsen']],
      sched: [['2026-10-15', 'Halloween Havoc', 'Smithfield, RI', '5-0, Champions'], ['2026-10-23', 'Nightmare on Norton Ave', 'Taunton'], ['2027-04-30', 'Clash of the Titans', 'Fall River'], ['2027-05-14', 'MA State Tournament', ''], ['2027-05-28', 'Ed Keene Memorial Day Tournament', 'Plainville'], ['2027-06-04', 'Swinging into Summer Showdown', 'Lakeville']] },
    { id: '10u-futures-egan-keddy', name: '10U Futures Egan/Keddy', age: '10U', level: 'Futures', head: 'Katie Egan', staff: ['Dave Keddy, assistant coach'],
      roster: [['1', 'Ava Mellon'], ['3', 'Emily Cowell'], ['4', 'Paisley Carrigan'], ['7', 'Caroline Carney'], ['8', 'Mckenna Egan'], ['9', 'Malia Anderson'], ['10', 'Audrey Keddy'], ['11', 'Alianna Pueschner'], ['18', 'Maya Almada'], ['21', 'Myka McKenna'], ['23', 'Ivy Fowler'], ['31', 'Caidyn Panos']],
      sched: [['2027-05-20', 'Eclipse Softball Cosmic Clash', 'Cranston, RI'], ['2027-06-18', '18th Annual Think Pink', 'Tewksbury']] },
    { id: '10u-futures-vezina', name: '10U Futures Vezina', age: '10U', level: 'Futures', head: 'Shane Vezina', staff: ['Justin Paull, assistant coach', 'Brian Solecki, assistant coach', 'Christina Colon, assistant coach'],
      roster: [['0', 'Morgan Przeszlo'], ['1', 'Grace Solecki'], ['4', 'Kacie Paull'], ['11', 'Ella Lentini'], ['14', 'Abby Vaccaro'], ['16', 'Jordyn Colón'], ['17', 'Chloe Carvalho'], ['21', 'Anabelle Graham'], ['26', 'Ella Vezina'], ['27', 'Hailey Desmond']],
      sched: [['2026-10-30', 'RI Bombers/Rockets Toys for All Slam', 'Cranston, RI'], ['2027-05-28', 'Ed Keene Memorial Day Tournament', 'Plainville'], ['2027-06-11', 'AGS Summer Slam', 'Warwick, RI'], ['2027-06-18', '18th Annual Think Pink', 'Tewksbury'], ['2027-07-23', 'Eclipse Softball Solar Showdown', 'Cranston, RI']] },
    { id: '11u-elite-gauthier', name: '11U Elite Gauthier', age: '11U', level: 'Elite', head: 'Jeff Gauthier', headNote: 'staff page', staff: [],
      roster: [['0', 'Scarlett Stocco'], ['3', 'Aidan Kurkul'], ['5', 'Aubrey Enos'], ['7', 'Ember Dupont'], ['11', 'Ayla Steed'], ['12', 'Everly Cashman'], ['63', 'Lucy Woodman'], ['77', 'Olivia Leathers'], ['97', 'Brihanna Stryjewski']],
      sched: [['2026-10-09', 'Columbus Day Clash', 'Plainville'], ['2026-10-17', 'Halloween Spooktacular', 'Fastpitch Nation Park, CT', '1-3'], ['2026-10-30', 'RI Bombers Fall Brawl', 'Cranston, RI']] },
    { id: '12u-platinum-conners', name: '12U Platinum Conners', age: '12U', level: 'Platinum', head: 'Charlie Conners', headImg: 'charlie-conners', headNote: 'coach spotlight', staff: [],
      roster: [['', 'Ayva Ernst'], ['', 'Rae Conners'], ['', 'Lila Shea'], ['', 'Layla Harding'], ['', 'Anna Lynch'], ['', 'Madelyn Slattery']],
      sched: [['2026-09-19', 'Fall Classic', 'Taunton', '2nd place'], ['2026-10-03', 'Toys for All Slam', 'Cranston, RI', 'Champions'], ['2026-10-17', 'FPN', 'Fastpitch Nation Park, CT', '5-0'], ['2027-05-14', 'MA State Tournament', 'Taunton'], ['2027-06-04', 'Battle in the Boro', 'Attleboro']] },
    { id: '12u-thomas', name: '12U Thomas', age: '12U', level: 'Club', head: 'Lisa Thomas and Reggie Thomas', headNote: 'staff page', staff: [],
      roster: [['4', 'Elaina Ouellette'], ['8', 'Ella Costa'], ['11', 'Charlotte Jones'], ['12', 'Mikelle Fowler'], ['14', 'Ryleigh Singleton'], ['19', 'Sadie Fidalgo'], ['21', 'Abrielle Thomas'], ['22', 'Sage Gillan'], ['38', 'Lilyanna Recinos']],
      sched: [['2026-10-10', 'Battle of the Bay', 'Tiverton, RI', 'Champions'], ['2026-10-23', 'Nightmare on Norton Ave', 'Taunton', 'Champions'], ['2027-04-30', 'Clash of the Titans', 'Fall River']] },
    { id: '12u-st-ours', name: '12U St. Ours', age: '12U', level: 'Club', head: 'Adam St. Ours', headImg: 'adam-st-ours', staff: ['Brian A., assistant coach'],
      roster: [['4', 'Elliot Craven'], ['7', 'Aria Oliveira'], ['8', 'Emma Chace'], ['10', 'Tiffany Carvalho'], ['12', 'Kenzie Sullivan'], ['15', 'Addy Deery'], ['18', 'Georgia Sheehan'], ['23', 'Hailey Wilson'], ['24', 'Sunny Dean'], ['43', 'Aubrey St Ours'], ['49', 'Alaina Ngan']],
      sched: [['2026-10-31', 'Toys for All Slam', 'Cranston, RI']] },
    { id: '13u-platinum-connors', name: '13U Platinum Connors', age: '13U', level: 'Platinum', head: 'Jason Connors', headImg: 'jason-connors', headNote: 'staff page', staff: [], roster: [],
      sched: [['2026-10-09', 'Battle of the Bay', 'Tiverton, RI', '4-2, 2nd place'], ['2026-10-23', 'Nightmare on Norton Ave', 'Taunton'], ['2026-11-07', 'Honor Our Veterans', 'Fastpitch Nation Park, CT', '1-2, rained out'], ['2027-04-09', "April Fool's Fest", 'Plainville'], ['2027-06-11', 'TJ Bauer Memorial Tournament', 'Assonet'], ['2027-06-18', 'MA State Tournament', ''], ['2027-06-25', 'Swinging into Summer Showdown', 'Assonet']] },
    { id: '14u-premier-darrah-sateriale', name: '14U Premier Darrah/Sateriale', age: '14U', level: 'Premier', head: 'Jim Darrah', staff: ['Steve Sateriale, assistant coach', 'Jeffrey Maynard, assistant coach'],
      roster: [['3', 'Tessa Sateriale'], ['4', 'Elayna Darrah'], ['7', 'Cloyie Isabelle'], ['10', 'Fiona Stocco'], ['13', 'Emelia Maynard'], ['15', 'Aubrey Camara'], ['23', 'Olivia Clinton'], ['28', 'Kali Buckingham'], ['32', 'Julia Friedman'], ['44', 'Lucy Tinio']],
      sched: [['2026-10-09', 'Columbus Day Clash', 'Plainville'], ['2027-06-11', 'Bay State Bash', 'New Bedford'], ['2027-07-23', 'Xtreme 14U Tourney', 'Swansea'], ['2027-07-30', 'MWV Summer Finale', 'Conway, NH']] },
    { id: '14u-bailey', name: '14U Bailey', age: '14U', level: 'Club', head: 'Jeffrey Bailey', staff: ['Tom Mori, assistant coach'],
      roster: [['00', 'Avery Alves'], ['2', 'Shiloh Anderson'], ['3', 'Lily Shalloo'], ['4', 'Zoey Meunier'], ['5', 'Leia Bonet'], ['6', 'Serena Daghlian'], ['10', 'Cat Reilly'], ['13', 'Mackenzie Sullivan'], ['16', 'Isabelle Miller'], ['28', 'Callie Bailey'], ['31', 'Avery Mori'], ['33', 'Ellen DeForest']],
      sched: [['2026-10-02', 'Bombers Fall Brawl', 'Cranston, RI', '0-3'], ['2026-10-29', 'Toys For All Slam', 'Cranston, RI'], ['2027-04-30', 'CGSL Spring Fling', 'Chelmsford'], ['2027-06-04', '18th Annual Think Pink', 'Tewksbury'], ['2027-08-15', '38th Annual End of Year Invitational', 'Tewksbury']] },
    { id: '14u-egan', name: '14U Egan', age: '14U', level: 'Club', head: 'Coach Egan', staff: [], roster: [],
      sched: [['2026-10-16', 'RI Rockets Rock-tober Fest', 'Johnston, RI', '3-0, Champions']] },
    { id: '16u-pomfret', name: '16U Pomfret', age: '16U', level: 'Club', head: 'Coach Pomfret', staff: [], roster: [],
      sched: [['2026-09-18', 'Apponaug Fall Charity Classic', 'Warwick, RI', '1-1, rained out'], ['2026-10-17', 'RI Rockets Rocktoberfest', 'Johnston, RI'], ['2027-06-18', 'Think Pink', 'Tewksbury'], ['2027-06-26', 'K-9 Classic Invitational', 'Stoughton'], ['2027-07-16', 'Bay State Summer Sizzler', 'Acushnet'], ['2027-07-23', 'RI Rockets Sgambato Memorial', 'Johnston, RI']] },
    { id: '16u-levy-bernard', name: '16U Levy/Bernard', age: '16U', level: 'Club', head: 'Coaches Levy and Bernard', staff: [],
      roster: [['', 'Alexis Levy'], ['', 'Delaney Souza'], ['', 'Gianna Loyd'], ['', 'Izzy Troncoso']],
      sched: [['2026-10-23', 'Halloween Havoc', 'Smithfield, RI']] },
    { id: '16u-sullivan', name: '16U Sullivan', age: '16U', level: 'Club', head: 'Mike Sullivan', headNote: 'staff page', staff: [], roster: [],
      sched: [['2026-10-24', 'Halloween Havoc', 'Smithfield, RI'], ['2026-11-07', 'Honor our Veterans', 'Fastpitch Nation Park, CT'], ['2027-06-18', '17th Annual Eddie Silvia Memorial Tournament', 'North Dighton'], ['2027-06-26', 'Glosta Fiesta Tournament', 'Gloucester'], ['2027-07-31', 'MWV Summer Finale', 'Conway, NH']] },
    { id: '18u-showcase-delcarmen', name: '18U Showcase Delcarmen', age: '18U', level: 'Showcase', head: 'Coach Delcarmen', staff: [], roster: [],
      sched: [['2026-10-10', '2026 Fall NE College Showcase', '', '2-2'], ['2026-10-23', 'Backstop Diamond Showcase', 'Warwick, RI', '1-3'], ['2026-11-06', '9th Annual Elite Fall Showcase', 'Warwick, RI'], ['2027-06-18', "Xtreme Father's Day Tournament", 'Swansea'], ['2027-07-16', 'Cape Cod Showcase', 'Swansea'], ['2027-07-23', '18U USA Softball of MA State Championship', '']] }
  ],

  levels: [
    ['Futures', 'Where it starts. Mostly first and second year players at 8U and 10U learning the game the Chaos way.'],
    ['Club', 'Traditional club teams at every age, with the same coaching and the same commitment to getting better.'],
    ['Elite, Platinum and Premier', 'Next level teams picked at tryouts for players who are all in on softball. Heavier schedule, more travel, trips to nationals.'],
    ['Showcase', 'For college bound players: showcase events, recruiting support, seminars and direct contact with college coaches.']
  ],

  /* 2025-26 results as posted on the club's schedule pages. rows: [date, event, place, result] */
  lastSeason: [
    { team: '10U Gauthier', line: '35-5-1 in posted tournament play, five titles', rows: [['2025-09-26', 'New England Fall Classic Series', 'Marlborough', '5-0, Champions'], ['2025-10-17', 'Halloween Havoc', 'Smithfield, RI', '5-0, Champions'], ['2025-10-24', 'Nightmare at Phillips Hill', 'Coventry, RI', '5-0, Champions'], ['2026-04-25', 'Flower Power', 'Fastpitch Nation Park, CT', '5-1, 2nd place'], ['2026-05-01', '10U Madness Spring Fling', 'Middleborough', '5-0, Champions'], ['2026-05-15', '2026 10U State Championship', '', '4-1'], ['2026-06-05', 'Ocean State Blitz', '', '5-0, Champions'], ['2026-06-12', 'Summer Classic', '', '1-3-1']] },
    { team: '12U Platinum (Connors)', line: '57-12 in posted tournament play, five titles', rows: [['2025-09-19', 'New England Fall Classic', 'Taunton', '3-2'], ['2025-10-17', 'USA Tournament Series October Slugfest', '', '5-0, 1st place'], ['2025-10-24', 'Halloween Bash', 'Plainville', '5-0, 1st place'], ['2025-11-08', 'Honor Our Veterans', 'Windsor, CT', '5-1, 2nd place'], ['2025-12-27', 'Beantown Throwdown', 'Carter Playground, Boston', '6-0, 1st place'], ['2026-02-14', 'Florida Triple Crown', 'St. Petersburg, FL', '3-4, 2nd in Silver bracket'], ['2026-02-20', 'February Freakout', 'Union Point, Weymouth', '3-2, 2nd place'], ['2026-02-28', 'Carter Bubble 14U Tournament', 'Carter Playground, Boston', '4-0, 1st place'], ['2026-04-10', "April Fool's Fest (14U)", 'Plainville', '4-1, semifinals'], ['2026-05-08', 'HELLO Summer: Carol Savino Memorial', 'Assonet', '6-0, 1st place'], ['2026-05-15', '12U USA Softball of MA State Championship', '', '4-1'], ['2026-05-22', 'Home Runs for Heroes Memorial Day Invitational', 'Taunton', '3-0, rained out Sunday'], ['2026-05-30', 'The Thin Blue Line', 'Fastpitch Nation Park, CT', '6-1, 2nd place']] },
    { team: '14U Platinum (Connors)', line: '38-20-1 in posted tournament play, three titles and 2nd at nationals', rows: [['2025-10-10', 'Columbus Day Clash', 'Plainville', '4-1, 2nd place'], ['2025-10-18', 'October Slugfest', '', '5-0, 1st place'], ['2025-10-24', 'Halloween Bash', 'Plainville', '6-0, 1st place'], ['2026-05-22', 'Ed Keene Memorial', 'Plainville', '3-0, 1st place, rained out Sunday'], ['2026-07-10', 'Nationals', 'Oswego, NY', '6-1, 2nd place'], ['2026-07-24', 'Swansea Extreme 14U', 'Swansea', '5-1']] },
    { team: '14U King Premier', line: 'Three fall titles', rows: [['2025-09-06', "RI Fire N' Ice 14U Classic", 'Coventry, RI', '3-0, 1st place'], ['2025-09-20', 'Curry College Showcase', '', '4-0, Champions'], ['2025-10-04', '1st Annual WIN Charity Tournament', '', 'Champions']] },
    { team: '14U Sullivan', line: '18-6-2 going into the Weymouth Dome League final', rows: [['2025-10-24', 'Nightmare on Norton Ave', 'Taunton', '4-1, 2nd place'], ['2025-11-01', 'USA Tournament Series Halloween Havoc', '', '4-1, 1st place'], ['2026-06-11', 'Apponaug Summer Slam', 'Warwick, RI', '5-1, 2nd place']] },
    { team: '12U Ernst', line: 'Silver bracket winners at the state championship', rows: [['2026-04-10', 'April Fools Fest', 'Plainville', '4-2, 2nd place'], ['2026-05-15', '12U USA Softball of MA State Championship', 'Attleboro', '4-2, 1st place Silver']] },
    { team: '12U Egan', line: 'Two runner up finishes', rows: [['2025-11-01', 'USA Tournament Series Halloween Havoc', '', '3-2-1, 2nd place'], ['2026-06-26', 'Thunderstorm', 'Rehoboth', '4-1-1, 2nd place'], ['2026-07-10', 'Top 100 Nationals', 'Oswego, NY', '2-3-1']] },
    { team: '16U Connors Showcase', line: '', rows: [['2025-09-27', 'Snapdragons Tournament', 'North Kingstown, RI', '3-1, 2nd place'], ['2025-10-10', 'College Showcase', '', '2-2']] }
  ],

  /* Alumni and commits, from the club's "Alumni and Commits" page. img = official college roster headshot where name and school matched. */
  class2026: [
    { n: 'Elsie Testa', hs: 'Abington High School', c: 'UMass Boston' },
    { n: 'Isabella Abrams', hs: 'East Bridgewater High School', c: 'Bridgewater State University' },
    { n: 'Cailyn Durand', hs: 'Case High School', c: 'Curry College' },
    { n: 'Meghan Pereira', hs: 'Case High School', c: 'Salem State University' },
    { n: 'Dani Jameson', hs: 'Mansfield High School', c: 'Suffolk University' },
    { n: 'Riley Egan', hs: 'East Bridgewater High School', c: 'Bridgewater State University' },
    { n: 'Lexi Donahue', hs: 'Braintree High School', c: 'UMass Boston' },
    { n: 'Emi Cooke', hs: 'Whitman-Hanson High School', c: 'Bridgewater State University' },
    { n: 'Gianna Bassett', hs: 'North Quincy High School', c: 'Fisher College' },
    { n: 'Mia Holmes', hs: 'East Bridgewater High School', c: 'Salve Regina University' }
  ],
  formerCommits: [
    { n: 'Aniyah Bailey', hs: 'Taunton High School', c: 'UMass Amherst', d: 'Division I', y: 2027 },
    { n: 'Jillian Ondrick', hs: 'Weymouth High School', c: 'University of South Carolina', d: 'Division I', y: 2027 },
    { n: 'Lucy Perachio', hs: 'Norton High School', c: 'Southern New Hampshire University', d: 'Division II', y: 2026 },
    { n: 'Jolee Anderson', hs: 'Wareham High School', c: 'Salem State University', y: 2026 }
  ],
  alumni: [
    { n: 'Shannon MacLeod', c: 'Boston College', d: 'Division I', y: 2028, img: 'shannon-macleod', pos: 'RHP', no: '16' },
    { n: 'Delaney Moquin', c: 'Fairfield University', d: 'Division I', y: 2029, img: 'delaney-moquin', pos: 'P/DP', no: '14' },
    { n: 'Chloe Kelly', c: 'Stonehill College', d: 'Division I', y: 2025, img: 'chloe-kelly', pos: 'OF/INF', no: '22' },
    { n: 'Taylor Reid', c: 'Southern New Hampshire University', d: 'Division II', y: 2028, img: 'taylor-reid', pos: 'C', no: '20' },
    { n: 'Alyssa Edwards', c: 'University of Hartford', y: 2028, img: 'alyssa-edwards', pos: 'INF', no: '50' },
    { n: 'Amelia Davis', c: 'WPI', y: 2028, img: 'amelia-davis', pos: 'C', no: '11' },
    { n: 'Brianna Ghilardi', c: 'Johnson & Wales University', y: 2027, img: 'brianna-ghilardi', pos: 'P', no: '11' },
    { n: 'Cate Viola', c: 'Middlebury College', y: 2027, img: 'cate-viola', pos: 'UT', no: '3' },
    { n: 'Madyson Bryan', c: 'Wheaton College', y: 2029, img: 'madyson-bryan', pos: '1B', no: '22' },
    { n: 'McKenzie Foley', c: 'Roger Williams University', y: 2028, img: 'mckenzie-foley', pos: 'UTL', no: '23' },
    { n: "Nina O'Neil", c: 'UMass Dartmouth', y: 2028, img: 'nina-oneil', pos: 'C/IF', no: '12' },
    { n: 'Samantha Waters', c: 'Skidmore College', y: 2028, img: 'samantha-waters', pos: 'INF', no: '4' },
    { n: 'Sydney Menz', c: 'UMass Dartmouth', y: 2026, img: 'sydney-menz', pos: 'OF', no: '9' },
    { n: 'Trinity Payne', c: 'Simmons University', y: 2026, img: 'trinity-payne', pos: 'INF/P', no: '13' },
    { n: 'Addison Willett', c: 'Plymouth State University', y: 2029, img: 'addison-willett', pos: '2B/OF', no: '21' },
    { n: 'Abby Greene', c: 'Curry College', y: 2028 },
    { n: 'Camryn Whitman', c: 'Mass Maritime Academy', y: 2028 },
    { n: 'Eva Surette', c: 'Westfield State University', y: 2028 },
    { n: 'Hannah Burton', c: 'Mass Maritime Academy', y: 2026 },
    { n: 'Kalisa Pomfret', c: 'Westfield State University', y: 2029 },
    { n: 'Lauryn Meade', c: 'Anna Maria College', y: 2027 },
    { n: 'Mel Reese', c: 'Regis College', y: 2027 },
    { n: 'Sydney Moreton', c: 'Westfield State University', y: 2027 },
    { n: 'Victoria Becker', c: 'Bridgewater State University', y: 2026 },
    { n: 'Rebecca Hornung', c: 'Community College of Rhode Island', y: 2027 },
    { n: 'Crystyliah Covel', c: 'Community College of Rhode Island', y: 2027 }
  ],
  clubBall: [['Lily Welch', 'University of Maine', 2027], ['Kaya DeAngelis', 'Stonehill College', 2026], ['Jayme Carr', 'University of New Hampshire', 2026], ['Autumn Fletcher', 'University of New Hampshire', 2027]],

  leaders: [
    { name: 'Jason Connors', role: 'Owner and coach', img: 'jason-connors',
      bio: ['Jason founded Chaos in 2014 and still coaches in it every week. He is the head softball coach at Southeastern Regional Vocational Technical High School and the owner and lead instructor at South Shore Velocity, where he teaches hitting and fielding full time.', 'The club lists his recent record at 169-60. His coaching comes back to the same things every practice: fundamentals, softball IQ, confidence, accountability and work ethic.'] },
    { name: 'Kayla Connors', role: 'President and coach', img: 'kayla-connors',
      bio: ['Kayla is president and co-owner and runs the day to day: apparel, equipment, programming and planning. In 2025-26 she was on the staff of three Chaos national level teams, and she coaches at Southeastern Regional as well.', 'She also organizes and plays for the Chaos 18+ fastpitch team, and owns Kaycon Photography, the club\'s official photographer. She holds a master\'s degree in criminal justice.'] },
    { name: 'Jonathan Kempton', role: 'Practice and player coordinator, tournament director', email: 'jonathan@southshorechaos.com', phone: '781-588-9325',
      bio: ['Jonathan handles practices, player placement and the tournaments Chaos hosts, including the End of Summer Invitational in West Bridgewater.'] }
  ],
  spotlights: [
    { name: 'Jeff Gauthier', role: '11U Elite', text: 'The first coach in Chaos to have a 10U team, and he coached that group all the way through 18U. From 2020 to 2022 his teams won 85 percent of their games and more than 15 championships while playing up. He is Director of Player and Coach Development for Kingston Youth Softball and has run a 10 week winter skills clinic there for 14 years.' },
    { name: 'Jack Ernst', role: 'Coach', img: 'jack-ernst', text: 'Started with Chaos alongside his daughters Mady and Ayva on the very first Futures team. His 10U Elite team went 32-2-1 in 2025 with a winter league title and four tournament championships. He believes in the Chaos motto, athletic and tough, and it shows on the field.' },
    { name: 'Charlie Conners', role: '12U Platinum', img: 'charlie-conners', text: 'More than 20 years of coaching. Charlie is the head varsity softball coach and assistant varsity basketball coach at Archbishop Williams High School, and the founder and president of Dorchester Travel Softball.' }
  ],

  facilities: [
    { name: 'West Bridgewater softball fields', kind: 'Outdoor home fields', addr: '67 North Main St, West Bridgewater, MA', text: 'North Field, South Field, Sullivan Field and Farm Field, with batting cages, a snack shack and a clubhouse. Tryouts, practices and the End of Summer Invitational are played here.', img: 'gfx/fields-map', w: 834, h: 807, contain: true },
    { name: 'East Coast Eagles Baseball Training', kind: 'Indoor turf', addr: '798 North Bedford St, East Bridgewater, MA', text: 'A full indoor turf infield with tunnels, listed on the club\'s facilities page.', img: 'photos/fac-turf', w: 786, h: 525 },
    { name: 'The Batcave', kind: 'Home of South Shore Velocity', addr: '131 Centre Ave, Abington, MA', text: 'Air conditioned indoor cages where Jason runs lessons most weeknights from 4 to 9 pm. Chaos apparel is in stock here too.', img: 'gfx/batcave', w: 1175, h: 725 }
  ],

  /* South Shore Velocity. Prices are the ones the club posted in 2025 and 2026 unless sample:true. */
  lessons: [
    { id: 'first', name: 'First visit evaluation', per: 'private, 1 hour', price: 75, note: 'Required first lesson for new Velocity students' },
    { id: 'private', name: 'Private lesson', per: '1 on 1, 1 hour', price: 100 },
    { id: 'partner', name: 'Partner lesson', per: '2 players, 1 hour, each', price: 50, note: 'Most popular' },
    { id: 'triple', name: 'Triple lesson', per: '3 players, 1 hour, each', price: 35 },
    { id: 'group', name: 'Small group', per: '4 players, 1 hour, each', price: 25 },
    { id: 'cage', name: 'Cage rental', per: '1 tunnel, 1 hour', price: 15 },
    { id: 'camp', name: 'Summer pop up camp week', per: '4 mornings, ages 6 to 12', price: 225, sample: true, note: 'Limited to 14 players' }
  ],
  lessonSlots: ['Mon 4 pm', 'Mon 6 pm', 'Wed 5 pm', 'Wed 7 pm', 'Thu 6 pm', 'Sat 10 am', 'Sat 1 pm', 'Sun 11 am'],

  tourney: { name: 'End of Summer Invitational', last: 'August 8 to 10, 2025', where: 'WBYAA fields, West Bridgewater, MA', age: '16 and under, Class B', format: '3 game pool, then single elimination', fee: 650, max: 10, sanction: 'USA Softball of Massachusetts', deposit: 300 },

  tryouts: {
    facts: [['When', 'Mid July, in the evening, with a night for each age group.'], ['Where', 'Outdoors at the West Bridgewater softball fields.'], ['How many nights', 'One is enough. You are welcome at more than one.'], ['Returning players', 'Everyone signs up and tries out, returners included. Wear your practice jersey.'], ['New players', 'Check in early and pick up a tryout T-shirt. In 2024 the tryout fee was $25, and free for returning players.']],
    sample: [['2027-07-13', '14U to 18U, any level', '7:00 pm'], ['2027-07-14', '12U, 14U and 18U, all levels', '7:30 pm'], ['2027-07-15', '8U, 10U and 12U', '7:00 pm'], ['2027-07-18', 'Make ups and second looks', 'TBD'], ['2027-07-20', '14U to 18U, any level', '7:00 pm']]
  },

  news: [
    { date: '2026-10-28', tag: 'Velocity', title: 'Open lessons this week', text: 'Partner spots opened up tonight and weekend lesson times have been added. Lessons with Jason are open to the public, baseball and softball, all ages.' },
    { date: '2026-10-23', tag: 'Results', title: '12U Thomas wins Nightmare on Norton Ave', text: 'Two tournaments, two titles this fall for 12U Thomas: Battle of the Bay in Tiverton on October 10 and Nightmare on Norton Ave in Taunton.' },
    { date: '2026-10-15', tag: 'Results', title: '10U Elite goes 5-0 at Halloween Havoc', text: 'Coach Connors and the 10U Elite team went unbeaten in Smithfield to take the championship.' },
    { date: '2026-10-03', tag: 'Results', title: '12U Platinum takes the Toys for All Slam', text: 'Champions in Cranston, two weeks after a second place finish at the Fall Classic in Taunton. They followed it with a 5-0 weekend at Fastpitch Nation Park.' },
    { date: '2026-04-02', tag: 'Velocity', title: 'New booking policy for first time Velocity students', text: 'A first lesson is now always a private session so Jason can evaluate each player properly. That first hour is $75, which is $25 off the standard private rate.' },
    { date: '2026-03-20', tag: 'Program', title: 'Two Chaos teams in the Weymouth Dome League finals', text: 'Coach Jeff\'s 10U team went in 24-0 across fall and dome play, and Coach Sullivan\'s 14U team earned its spot at 18-6-2. Both finals were at Union Point Sports Complex.' },
    { date: '2026-03-19', tag: 'Program', title: 'Comedy Night at the Whitman VFW', text: 'An adult night out hosted by Chaos and open to the public on April 3, with comedian Mark Riley. Raffle baskets and a silent auction instead of a ticket markup.' },
    { date: '2025-10-01', tag: 'Program', title: 'Chaos day at Boston College softball', text: 'Coach Jeff Gauthier set up a free day at a Boston College doubleheader for players not in tournaments, with the BC players meeting Chaos athletes and signing autographs after game two.' },
    { date: '2025-03-04', tag: 'Program', title: 'Crocs for every player and coach', text: 'Crocs donated a free pair to every player and coach in the program, a first in Chaos history. Each team earned theirs with a round of team videos.' },
    { date: '2025-02-09', tag: 'Program', title: 'Chaos scholarship fund off to a fast start', text: 'Two football squares grids sold out in a weekend and put the first $1,000 into a scholarship fund for Chaos high school seniors.' }
  ],

  faq: [
    ['Do you have to try out every year?', 'Yes. Returning players sign up and try out each summer just like new players.'],
    ['Will my daughter be pushed onto a travel heavy team?', 'No. Regional, elite and showcase teams are optional and picked at tryouts. Traditional club teams run at every age with the same coaching.'],
    ['Can she play other sports?', 'Yes. Club softball is a big commitment, but the Chaos mission statement says players should be able to enjoy other activities without excessive pressure.'],
    ['Do you need to be in Chaos to take lessons?', 'No. South Shore Velocity lessons are open to the public, baseball and softball, all ages.'],
    ['Where do teams practice?', 'Outdoors in West Bridgewater, indoors in East Bridgewater in winter, and at the cages in Abington.']
  ],

  samplePlayer: { name: 'Sample Player', no: '00', team: '16U', grad: 2029, pos: 'SS / 2B', bt: 'R / R', hs: 'High school shown here', meas: [['Home to first', '2.9 sec'], ['Overhand velocity', '58 mph'], ['Exit velocity', '66 mph'], ['Pop time', 'n/a']], stats: [['AVG', '.412'], ['OBP', '.487'], ['RBI', '31'], ['SB', '18']] }
};

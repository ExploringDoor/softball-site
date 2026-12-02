/* Empire Basketball sample: every fact here comes from the club's own website and flyers (read 12/1/2026). */
window.EYA = {
  name: 'Empire Basketball',
  org: 'Empire Youth Athletics',
  gym: { name: 'Empire Gym', street: '423 Park Ave.', city: 'Huntington, NY 11743', map: 'https://g.co/kgs/fXY1TJd' },
  office: { phone: '516-712-9860', text: '516-751-6714', email: 'empireyouthathletics@gmail.com' },
  links: {
    shop: 'https://sideline.bsnsports.com/schools/new_york/huntington/empire-youth-athletics',
    foundation: 'https://www.empireyouthathletics.com/empire-athletics-foundation',
    softball: 'https://empire-softball.vercel.app/',
    instagram: 'https://www.instagram.com/empireyouthathletics/',
    facebook: 'https://www.facebook.com/EmpireYouthAthleticsNY/',
    x: 'https://x.com/empireyouthathl',
    winterForm: 'https://form.jotform.com/empireyouthathletics/26-27-winter-basketball-tryouts',
    clinicForm: 'https://pci.jotform.com/form/262163950595161'
  },
  pillars: ['Effort', 'Maturity', 'Passion', 'Integrity', 'Respect', 'Enthusiasm'],
  seasons: [
    { name: 'Fall', text: 'Every boys player tries out in the Fall. Girls in grades 4 to 6 play one combined Fall and Winter season. Girls in 7th grade through high school play a standard Fall season.' },
    { name: 'Winter', text: 'Boys who made a Fall roster can keep playing in the Winter without trying out again. It is a choice, not a requirement. Winter tryouts are for new players.' },
    { name: 'Spring / Summer', text: 'The main travel season. Every athlete tries out for Spring, boys and girls. Older teams travel through the tri-state area.' }
  ],
  winterTryout: {
    date: '2026-11-08', label: 'November 8, 2026', fee: 30, feeNote: 'Includes practice jersey',
    slots: [
      { who: '2nd and 3rd grade boys', time: '9:00 to 10:15 AM' },
      { who: '4th and 5th grade boys', time: '10:15 to 11:30 AM' },
      { who: '6th to 8th grade boys', time: '11:30 AM to 12:45 PM' }
    ]
  },
  dribblers: {
    grades: 'K to 2nd', day: 'Saturdays', time: '9:00 to 10:00 AM', price: 300,
    sessions: [
      { n: '01', start: '2026-09-19', end: '2026-11-21' },
      { n: '02', start: '2026-11-28', end: '2027-01-30' },
      { n: '03', start: '2027-02-06', end: '2027-04-10' },
      { n: '04', start: '2027-04-17', end: '2027-06-19' }
    ]
  },
  rates: [
    { min: 1, max: 1, each: 80, name: 'Individual', sub: 'One athlete, one coach' },
    { min: 2, max: 3, each: 60, name: 'Small group', sub: '2 to 3 athletes' },
    { min: 4, max: 5, each: 50, name: 'Small group', sub: '4 to 5 athletes' }
  ],
  directors: [
    {
      name: 'Christina Raiti', role: 'Owner / Girls Basketball Director', img: 'raiti', email: 'Christina.Raiti@empireyouthathletics.com',
      short: ['Head Coach of LuHi Girls Basketball', '2023 Naismith Coach of the Year, the youngest coach to receive the honor', 'Finished No. 1 in the country in the 2023-24 ESPN National Rankings'],
      more: ['2024 Naismith Coach of the Year finalist', '2024: first coach and program to have three girls from the same school selected to the McDonald\'s All-American Game', 'Three straight years ranked in the national Top 10', '2023 NYS Federation Champions', '2022 Nike TOC Champions', 'Champions of the 40th Annual Iolani Classic', 'Three straight NYS Gatorade Player of the Year titles', 'More than 15 ESPN ranked players developed under her coaching', 'Named to the Silver Media Top 100 Most Influential Names in Girls Basketball, 2023 and 2024', 'Division I, II and III prospects sent on to college']
    },
    {
      name: 'Derek Klein', role: 'Owner / Boys Basketball Director', img: 'klein', email: 'Derek.Klein@empireyouthathletics.com',
      short: ['Boys Basketball Director of Long Island AAU programs for more than 9 years', 'Assistant Varsity Coach at national powerhouse LuHi', '12 years of experience in basketball training'],
      more: ['Has trained athletes from elementary school to college, and professional athletes', 'Played four years of college basketball at SUNY Brockport', 'Master\'s degree in Recreation and Sports Sciences']
    }
  ],
  crew: [
    { name: 'Leon Pursoo', role: 'Asst. Boys Basketball Director', img: 'pursoo' },
    { name: 'Tykei Greene', role: 'Head Performance Trainer', img: 'greene' }
  ]
};

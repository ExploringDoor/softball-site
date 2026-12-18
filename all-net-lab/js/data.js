/* All Net Shooting Lab: every number on the site, in one place. Sources are in SOURCES.md. */
window.LAB = {
  "shotsPerHour": 1200,
  "gymHoursLo": 3,
  "gymHoursHi": 5,
  "weeksPerMonth": 4,
  "plans": {
    "s1": {
      "name": "Shooting, 1 a week",
      "detail": "1 shooting reservation a week, 45 minutes",
      "lo": 100,
      "hi": 115,
      "per": "a month",
      "mins": 45
    },
    "s2": {
      "name": "Shooting, 2 a week",
      "detail": "2 shooting reservations a week, 45 minutes each",
      "lo": 115,
      "hi": 130,
      "per": "a month",
      "mins": 45
    },
    "su": {
      "name": "Unlimited shooting",
      "detail": "Up to 1 reservation a day, up to 1 hour on the machine",
      "lo": 165,
      "hi": 175,
      "per": "a month",
      "mins": 60
    },
    "g1": {
      "name": "Small group training, 1 a week",
      "detail": "2 to 4 players with a trainer, 4 trainings a month",
      "lo": 150,
      "hi": 180,
      "per": "a month"
    },
    "g2": {
      "name": "Small group training, 2 a week",
      "detail": "2 to 4 players with a trainer, 8 trainings a month",
      "lo": 300,
      "hi": 360,
      "per": "a month"
    },
    "ind": {
      "name": "Individual training",
      "detail": "One on one with a trainer, booked by the session",
      "lo": 85,
      "hi": 125,
      "per": "a session"
    },
    "c1": {
      "name": "Unlimited shooting + 1 training a week",
      "detail": "Unlimited shooting access with one training every week",
      "lo": 275,
      "hi": 325,
      "per": "a month",
      "source": "Unlimited Shooting + 1 Training per week"
    },
    "c2": {
      "name": "Unlimited shooting + 2 trainings a week",
      "detail": "Unlimited shooting access with two trainings every week",
      "lo": 350,
      "hi": 400,
      "per": "a month",
      "source": "Unlimited Shooting + 2 Trainings per week"
    }
  },
  "includes": [
    "Dr Dish player profile with stat tracking",
    "Light strength equipment",
    "Agility and footwork training space",
    "Ball handling stations",
    "Heavy ball training tools",
    "Open gyms",
    "Discounted training"
  ],
  "zones": {
    "bay": {
      "tag": "Shooting half",
      "title": "Shooting bays 01 to 05",
      "text": "One half of the gym is five shooting bays. Each one is a hoop with its own Dr Dish machine, and each one is reserved online for your session.",
      "points": [
        "Five height adjustable hoops",
        "Each bay available to reserve",
        "Brand new Dr Dish machines",
        "Stat tracking and progress monitoring"
      ]
    },
    "deep": {
      "tag": "Shooting half",
      "title": "Deep range",
      "text": "The shooting half is laid out with space to shoot from beyond the high school three point line.",
      "points": [
        "Room past the high school three point line",
        "Shared by the five bays"
      ]
    },
    "half": {
      "tag": "Training half",
      "title": "The half court",
      "text": "The other half of the gym is a full half court. This is where small group training and team rentals happen.",
      "points": [
        "A full half court",
        "Space for small group training",
        "Team rentals",
        "Warm ups and extra shooting before or after sessions"
      ]
    },
    "side": {
      "tag": "Training half",
      "title": "Two side hoops",
      "text": "Two more hoops sit beside the half court, for warming up or getting extra shots before or after your machine time.",
      "points": [
        "Two additional side hoops",
        "Open to members before or after a booked session"
      ]
    },
    "work": {
      "tag": "Off the court",
      "title": "Workout area",
      "text": "The lab's plan marks this room for weights, speed and agility, and heavy ball work. It comes with every membership.",
      "points": [
        "Light strength equipment",
        "Agility and footwork training space",
        "Ball handling stations",
        "Heavy ball training tools"
      ]
    },
    "door": {
      "tag": "Way in",
      "title": "Entry",
      "text": "There is no front desk. After you book, a QR code is sent to your phone and it unlocks the door.",
      "points": [
        "QR code on your phone unlocks the door",
        "Members only, no walk ins",
        "Cameras on 24/7"
      ]
    }
  }
};

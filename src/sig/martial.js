module.exports = {
 look: { motif: 'tri', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'schedule', kick: 'Class timetable', title: 'Pick a class and a time that suits you',
  sub: 'Classes at our Gandhi Nagar dojo. Ask us for timings at Trikuta Nagar and Bakshi Nagar.',
  cols: ['Time', 'Class', 'Who it is for'],
  tabs: [
   { name: 'Mon, Wed, Fri', rows: [
    ['6:30 to 7:30 am', 'Kickboxing fitness', 'Adults, all levels'],
    ['4:30 to 5:30 pm', 'Karate juniors', 'Age 8 to 14'],
    ['5:45 to 6:45 pm', 'Karate teens and adults', 'Age 15 and above'],
    ['7:00 to 8:00 pm', 'Competition team', 'By selection']
   ] },
   { name: 'Tue, Thu, Sat', rows: [
    ['7:00 to 8:00 am', 'Women only self defence', 'Women, age 14 and above'],
    ['4:30 to 5:15 pm', 'Little dragons', 'Age 5 to 7'],
    ['5:30 to 6:30 pm', 'Taekwondo juniors', 'Age 8 to 14'],
    ['6:45 to 7:45 pm', 'Taekwondo adults', 'Age 15 and above']
   ] },
   { name: 'Sunday', rows: [
    ['8:00 to 9:00 am', 'Seniors balance class', 'Age 50 and above'],
    ['10:00 am to 12:00 pm', 'Open sparring', 'Green belt and above']
   ] }
  ],
  cta: 'Book a free trial class'
 }
};

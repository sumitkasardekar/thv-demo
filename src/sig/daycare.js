module.exports = {
 look: { motif: 'bubbles', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'A day at Little Banyan', title: 'What your child does all day',
  sub: 'Every age group follows a gentle routine with meals, naps, play and learning. Pick an age group to see a typical day.',
  cols: ['Time', 'Activity', 'What it helps with'],
  tabs: [
   { name: 'Toddlers', rows: [['8:30 am', 'Breakfast and free play', 'Settling in and eating on their own'], ['10:00 am', 'Music and movement', 'Rhythm, balance and new words'], ['12:30 pm', 'Lunch and nap', 'Rest and healthy habits'], ['4:00 pm', 'Outdoor play and snack', 'Running, climbing and sharing']] },
   { name: 'Preschool', rows: [['9:00 am', 'Circle time and stories', 'Listening and speaking'], ['10:30 am', 'Letters, numbers and art', 'Getting ready for school'], ['1:00 pm', 'Lunch and quiet time', 'Rest and calm'], ['3:30 pm', 'Garden and sand play', 'Senses and teamwork']] },
   { name: 'After school', rows: [['1:30 pm', 'School pickup and lunch', 'A safe ride and a warm meal'], ['3:00 pm', 'Homework time', 'Finishing work with help'], ['4:30 pm', 'Games and reading', 'Friends and reading habits'], ['6:00 pm', 'Snack and free play', 'Winding down before pickup']] }
  ],
  note: 'Sample routine for this demo website.'
 }
};

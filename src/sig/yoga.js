module.exports = {
 look: { motif: 'waves', shape: 'round', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Class schedule', title: 'Find a class that fits your day',
  sub: 'Small groups of 12 at most in our Kadri studio. Pick a slot to see the class, teacher and level.',
  cols: ['Time', 'Class', 'Teacher and level'],
  tabs: [
   { name: 'Morning', rows: [
    ['6:00 to 7:00 am', 'Morning Hatha', 'Shobha K. · All levels'],
    ['7:15 to 8:15 am', 'Beginners’ batch', 'Raghav Shetty · New to yoga'],
    ['9:00 to 10:00 am', 'Yoga for back and joints', 'Dr. Meera Rao · Gentle, seniors welcome'],
    ['10:30 to 11:30 am', 'Prenatal yoga', 'Shobha K. · After 12 weeks, with doctor’s note']
   ] },
   { name: 'Evening', rows: [
    ['5:30 to 6:30 pm', 'Kids yoga (age 7 to 13)', 'Ananya Pai · Beginners'],
    ['6:30 to 7:30 pm', 'Evening flow', 'Raghav Shetty · Intermediate'],
    ['7:45 to 8:30 pm', 'Pranayama and meditation', 'Dr. Meera Rao · All levels'],
    ['7:00 to 8:00 pm', 'Online Hatha, live', 'Ananya Pai · All levels']
   ] },
   { name: 'Weekend', rows: [
    ['Sat 7:00 to 8:30 am', 'Long Hatha practice', 'Shobha K. · Intermediate'],
    ['Sat 10:00 to 11:00 am', 'Prenatal yoga', 'Shobha K. · All trimesters'],
    ['Sun 7:00 to 8:00 am', 'Seniors gentle yoga', 'Dr. Meera Rao · Gentle'],
    ['Sun 5:30 to 7:00 pm', 'Sunset yoga and sound relaxation', 'Raghav Shetty · All levels']
   ] }
  ],
  cta: 'Book a free trial class'
 }
};

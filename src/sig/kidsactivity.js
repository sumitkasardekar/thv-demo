module.exports = {
 look: { motif: 'spark', shape: 'pill', divider: 'wave' },
 sig: {
  type: 'schedule', kick: 'Batch timings', title: 'Find a batch that fits after school',
  sub: 'Ten children per batch at most. Pick a day to see the classes, ages and teachers.',
  cols: ['Time', 'Class', 'Age and teacher'],
  tabs: [
   { name: 'Mon and Wed', rows: [
    ['4:00 to 5:00 pm', 'Abacus junior', 'Age 6 to 9 · Ms. Savita'],
    ['5:15 to 6:15 pm', 'Abacus senior', 'Age 9 to 14 · Mr. Kiran'],
    ['6:30 to 7:15 pm', 'Phonics and reading', 'Age 4 to 6 · Ms. Neha']
   ] },
   { name: 'Tue and Thu', rows: [
    ['4:00 to 5:00 pm', 'Drawing and craft', 'Age 5 to 10 · Ms. Pooja'],
    ['5:15 to 6:15 pm', 'Handwriting', 'Age 6 to 10 · Ms. Savita'],
    ['6:30 to 7:30 pm', 'Mental maths', 'Age 10 to 14 · Mr. Kiran']
   ] },
   { name: 'Saturday', rows: [
    ['9:30 to 10:30 am', 'Little learners', 'Age 4 to 6 · Ms. Neha'],
    ['11:00 am to 12:30 pm', 'Chess club', 'Age 7 to 14 · Mr. Arun'],
    ['3:00 to 4:30 pm', 'Watercolour studio', 'Age 8 to 14 · Ms. Pooja']
   ] },
   { name: 'Sunday', rows: [
    ['10:00 to 11:00 am', 'Abacus revision', 'All levels · Mr. Kiran'],
    ['11:30 am to 1:00 pm', 'Chess practice games', 'Age 7 to 14 · Mr. Arun']
   ] }
  ],
  cta: 'Book a free trial class'
 }
};

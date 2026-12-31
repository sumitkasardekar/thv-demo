module.exports = {
 look: { motif: 'stripes', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'schedule', kick: 'Batch timings', title: 'Find a batch that fits your day',
  sub: 'Small batches with a coach for every group. Pick a sport to see this month\'s timings and seats left.',
  cols: ['Timing', 'Batch', 'Seats left'],
  tabs: [
   { name: 'Cricket', rows: [['6:00 to 8:30 am', 'Seniors, ages 13 to 19, Tue to Sat', '5 seats'], ['4:30 to 6:30 pm', 'Juniors, ages 7 to 12, Mon, Wed, Fri', '8 seats'], ['7:00 to 10:00 am', 'Weekend match practice, Sat and Sun', '12 seats']] },
   { name: 'Swimming', rows: [['6:30 to 7:15 am', 'Learn to swim, kids, Mon, Wed, Fri', '2 seats'], ['5:00 to 5:45 pm', 'Stroke improvement, Tue, Thu, Sat', '4 seats'], ['7:30 to 8:15 pm', 'Learn to swim, adults, Mon to Fri', '3 seats']] },
   { name: 'Summer camp', rows: [['1 to 28 May', 'Cricket camp, ages 7 to 16', '20 seats'], ['1 to 28 June', 'Swimming camp, ages 5 to 14', '18 seats']] }
  ],
  note: 'Sample timetable for this demo website.'
 }
};

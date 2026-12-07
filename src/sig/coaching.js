module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Batch timetable', title: 'Find a batch that fits your school timings',
  sub: 'All batches have 18 students at most. Pick a course to see this term’s timings.',
  cols: ['Timing', 'Batch', 'Days and faculty'],
  tabs: [
   { name: 'JEE', rows: [['6:30 to 9:30 am', 'JEE Two-Year (Class 11)', 'Mon to Sat · R. Mehta, P. Iyer'], ['3:30 to 6:30 pm', 'JEE Two-Year (Class 11), evening', 'Mon to Sat · S. Kulkarni'], ['7:00 to 10:00 am', 'JEE One-Year (Class 12)', 'Mon to Sat · A. Rao']] },
   { name: 'NEET', rows: [['7:00 to 10:00 am', 'NEET Two-Year (Class 11)', 'Mon to Sat · Dr. N. Bansal'], ['2:00 to 5:00 pm', 'NEET Repeater', 'Mon to Sat · K. Sharma'], ['5:30 to 8:30 pm', 'NEET One-Year (Class 12)', 'Mon to Fri · M. Joshi']] },
   { name: 'Foundation', rows: [['4:00 to 6:00 pm', 'Class 8 Foundation', 'Tue, Thu, Sat · V. Nair'], ['4:00 to 6:00 pm', 'Class 9 Foundation', 'Mon, Wed, Fri · V. Nair'], ['6:00 to 8:00 pm', 'Class 10 Boards plus Olympiad', 'Mon to Fri · T. Das']] },
   { name: 'Weekend', rows: [['9:00 am to 1:00 pm', 'Sunday test series', 'Sun · All faculty'], ['2:00 to 5:00 pm', 'Doubt clinic', 'Sat and Sun · Rotating']] }
  ]
 }
};

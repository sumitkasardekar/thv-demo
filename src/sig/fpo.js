module.exports = {
 look: { motif: 'stripes', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'schedule', kick: 'Collection calendar', title: 'When and where we collect each crop',
  sub: 'Members bring produce to their village centre on these days. Buyers can plan lots from the same calendar.',
  cols: ['Months', 'Collection centre', 'Grading and packing'],
  tabs: [
   { name: 'Oranges', rows: [['December to March', 'Katol, Narkhed and Jalalkheda centres, daily 7 am to 1 pm', 'Graded by size at the Katol pack house, 20 kg crates'], ['February to March, late crop', 'Katol centre, Monday to Saturday', 'Crates or bulk for juice units']] },
   { name: 'Cotton', rows: [['October to January', 'Kalmeshwar centre, Tuesday and Friday', 'Weighed and moisture checked, sent to ginning mills'], ['January to February', 'Narkhed centre, Saturday', 'Pooled lots of 10 tonnes and above']] },
   { name: 'Soybean', rows: [['October to December', 'All 6 centres, daily', 'Cleaned and graded, 50 kg bags'], ['December to January', 'Katol warehouse', 'Bulk lots for oil mills']] },
   { name: 'Tur and chana', rows: [['January to March, tur', 'Kalmeshwar and Katol centres', 'Cleaned, graded, 30 kg bags'], ['March to April, chana', 'All 6 centres', 'Cleaned, graded, 30 kg bags']] }
  ],
  note: 'Sample calendar for this demo website. Dates change each season with the crop and the weather.',
  cta: 'Ask about a lot'
 }
};

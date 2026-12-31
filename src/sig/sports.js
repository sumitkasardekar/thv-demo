module.exports = {
 look: { motif: 'tri', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'quiz', kick: 'Cricket bat finder', title: 'Which bat is right for your player?',
  sub: 'Answer three questions and we suggest a bat size and willow. Come to our Main Road store to feel the weight before you buy.',
  points: ['Machine and hand knocking for new bats', 'Grips, toe guards and bat covers fitted free', 'Exchange unused items within 7 days'],
  questions: [
   { q: 'Player height', options: [['Under 4 ft 6 in', 0], ['4 ft 6 in to 5 ft 3 in', 1], ['Above 5 ft 3 in', 2]] },
   { q: 'Ball used most', options: [['Tennis ball', 0], ['Leather ball, practice', 1], ['Leather ball, matches', 2]] },
   { q: 'Budget', options: [['Under ₹2,000', 0], ['₹2,000 to ₹6,000', 1], ['Above ₹6,000', 2]] }
  ],
  results: [
   ['Junior size, Kashmir willow', 'Size 3 to 5, light and easy to pick up. Good for tennis ball and early leather practice. From ₹1,200.'],
   ['Harrow or size 6, Kashmir willow', 'For growing players moving to leather ball nets. Knocked in and ready in 2 days. From ₹2,600.'],
   ['Full size, English willow', 'Short handle, Grade 3 to Grade 1 willow for match players. Knocking included. From ₹6,500.']
  ],
  note: 'Sample tool for this demo website. Prices are examples. Our staff confirm the size in store.',
  cta: 'Visit the store'
 }
};

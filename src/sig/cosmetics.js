module.exports = {
 look: { motif: 'spark', shape: 'pill', divider: 'curve', family: 'studio' },
 sig: {
  type: 'quiz', kick: 'Fragrance finder', title: 'Which fragrance will you love?',
  sub: 'Three quick questions. We suggest a fragrance family and a few testers to try at our Fatehsagar Road store.',
  points: ['Try testers on paper strips before you buy', 'Perfumes and traditional attars', 'Free gift wrap and a handwritten card'],
  questions: [
   { q: 'When will you wear it most?', options: [['Office and daytime', 0], ['Evenings and parties', 1], ['Weddings and festivals', 2]] },
   { q: 'Which smell do you like?', options: [['Fresh citrus or green tea', 0], ['Vanilla, oud or spice', 1], ['Rose, mogra or sandal', 2]] },
   { q: 'Your budget', options: [['Under ₹1,500', 0], ['₹1,500 to ₹5,000', 1], ['Above ₹5,000', 1], ['I want an attar', 2]] }
  ],
  results: [
   ['Fresh and light', 'Citrus and green fragrances that stay soft through the day. Body mists from ₹499, eau de parfum from ₹1,800.'],
   ['Warm and rich', 'Vanilla, amber and oud blends for evenings. Eau de parfum from ₹2,900, gift sets from ₹4,500.'],
   ['Traditional attars', 'Rose, mogra, khus and sandal attars, alcohol free, in 6 ml and 12 ml bottles from ₹350.']
  ],
  note: 'Sample tool for this demo website. Prices are examples. Do a patch test if you have sensitive skin.',
  cta: 'Visit and try testers'
 }
};

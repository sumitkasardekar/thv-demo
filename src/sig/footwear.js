module.exports = {
 look: { motif: 'dots', shape: 'pill', divider: 'wave', v: 1 },
 sig: {
  type: 'quiz', kick: 'Shoe finder', title: 'Find the right shoe in three taps',
  sub: 'Tell us who it is for and how they will wear it. We suggest a type to try in the store.',
  points: ['Free foot measuring for kids', 'Wide fittings in store', '7 day size exchange with the bill'],
  questions: [
   { q: 'Who is it for?', options: [['A school going child', 0], ['Me, for work', 1], ['Me, for walking or sport', 2], ['An elder at home', 3]] },
   { q: 'How long will they wear it each day?', options: [['Most of the day', 0], ['A few hours', 1], ['For workouts or walks', 2]] },
   { q: 'What matters most?', options: [['Fit and grip', 0], ['Smart look', 1], ['Cushioning', 2], ['Softness and easy wear', 3]] }
  ],
  results: [
   ['School shoes', 'Measured for length and width, with a firm back and a sole that grips. Bring the school rules for colour.'],
   ['Formal or office shoes', 'Leather shoes or loafers with a cushioned insole for long days.'],
   ['Running or walking shoes', 'Light shoes with good cushioning. Try them with your sports socks in the store.'],
   ['Comfort and wide fit', 'Soft, wide shoes with velcro or slip-on fronts, good for elders and tired feet.']
  ],
  note: 'Sample tool for this demo website.',
  cta: 'Visit the store'
 }
};

module.exports = {
 look: { motif: 'rings', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'quiz', kick: 'Frame finder', title: 'Which frame suits your face?',
  sub: 'Answer three quick questions. We show three styles to try at our MG Road store.',
  points: ['Free eye test with every pair', 'Over 1,500 frames to try on', 'Glasses ready in 1 to 2 days'],
  questions: [
   { q: 'Your face shape', options: [['Round', 0], ['Square', 1], ['Oval', 2], ['Heart', 1]] },
   { q: 'Where you wear them most', options: [['Office and screens', 0], ['Driving and outdoors', 2], ['All day, every day', 1]] },
   { q: 'Your budget for frame and lenses', options: [['Under ₹2,500', 0], ['₹2,500 to ₹6,000', 1], ['Above ₹6,000', 2]] }
  ],
  results: [
   ['Rectangle frames', 'Clean straight lines that balance soft features. Light TR90 frames with blue-cut lenses from ₹1,990.'],
   ['Round and oval metal frames', 'Soft curves to ease sharp jawlines. Thin titanium-look frames with anti-glare lenses from ₹3,490.'],
   ['Aviator and browline frames', 'Bold top line for a sharp look, with photochromic or polarised lenses from ₹5,990.']
  ],
  cta: 'Book a free eye test'
 }
};

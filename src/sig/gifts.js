module.exports = {
 look: { motif: 'dots', shape: 'pill', divider: 'zigzag', family: 'studio' },
 sig: {
  type: 'quiz', kick: 'Gift finder', title: 'Not sure what to gift?',
  sub: 'Tell us who it is for and the occasion. We suggest a gift and can wrap it at our Lanka shop.',
  points: ['Free gift wrapping on all orders', 'Delivery across Varanasi the same day'],
  questions: [
   { q: 'Age group', options: [['1 to 4 years', 0], ['5 to 12 years', 1], ['Teens', 2], ['Adults', 3]] },
   { q: 'Occasion', options: [['Birthday', 1], ['Diwali or Rakhi', 3], ['Exam results or school prize', 2], ['Thank you gift', 3]] },
   { q: 'Budget', options: [['Under ₹500', 0], ['₹500 to ₹1,500', 1], ['Above ₹1,500', 2]] }
  ],
  results: [
   ['Toddler activity set', 'Soft blocks, stacking rings and a sound book. Safe, non-toxic and from ₹449.'],
   ['Family board game', 'Ludo, carrom-style games or a 500-piece puzzle the whole family can play, from ₹599.'],
   ['Art and craft kit', 'Colours, sketchbook, clay and a project guide for young artists, from ₹750.'],
   ['Festive hamper', 'Dry fruits, a brass diya, a diary and a pen set in a gift box, from ₹999.']
  ],
  cta: 'Ask us to pack it'
 }
};

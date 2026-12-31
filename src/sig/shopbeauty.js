module.exports = {
 look: { motif: 'leaf', shape: 'round', divider: 'wave' },
 sig: {
  type: 'quiz', kick: 'Routine finder', title: 'Not sure where to start?',
  sub: 'Answer three quick questions and we suggest a simple routine from the Kadal range.',
  points: ['Full ingredient list on every product', 'Try a mini before you buy the full size'],
  questions: [
   { q: 'How does your skin feel by afternoon?', options: [['Oily and shiny', 0], ['Tight and dry', 1], ['Oily in some places, dry in others', 2]] },
   { q: 'What would you like to start with?', options: [['A light face wash', 0], ['Something rich for dry patches', 1], ['A small kit to try many things', 2]] },
   { q: 'Where do you spend your day?', options: [['Outdoors in the sun', 0], ['In an air conditioned office', 1], ['A bit of both', 2]] }
  ],
  results: [
   ['Light and fresh', 'Rose and sandal face wash, aloe toner and the daily sunscreen gel. Patch test first.'],
   ['Rich and soft', 'Saffron night cream, cocoa and shea body butter and the vanilla lip balm. Patch test first.'],
   ['Try a little of everything', 'Our try me minis set of 6. Find what you like before buying full sizes.']
  ],
  note: 'Sample routine finder for this demo shop. Suggestions are examples, not medical advice.',
  cta: 'Ask us on WhatsApp'
 }
};

module.exports = {
 look: { motif: 'bubbles', shape: 'soft', divider: 'wave', family: 'studio' },
 sig: {
  type: 'quiz', kick: 'Plant finder', title: 'Which plants will grow well at your place?',
  sub: 'Answer three quick questions about your space. We suggest plants from our Kankanady nursery that suit it.',
  points: ['Over 600 kinds of plants', 'Delivery and planting across Mangaluru', 'Send a photo anytime a plant looks unwell'],
  questions: [
   { q: 'Where will the plants go?', options: [['Inside the flat', 0], ['Balcony or window', 1], ['Terrace or open yard', 2]] },
   { q: 'How much direct sun does it get?', options: [['Hardly any', 0], ['2 to 4 hours', 1], ['Most of the day', 2]] },
   { q: 'How much time do you have for plants?', options: [['A few minutes a week', 0], ['A little every day', 1], ['I love gardening', 2]] }
  ],
  results: [
   ['Easy indoor greens', 'Snake plant, ZZ plant, money plant and peace lily. They handle low light and Mangaluru humidity. From ₹180 with a pot.'],
   ['Balcony flowers and herbs', 'Ixora, jasmine, periwinkle, tulsi and mint. A balcony starter set of 8 plants with pots is ₹2,400.'],
   ['Fruit and kitchen garden', 'Grafted mango or sapota, curry leaf, chilli and greens in grow bags. Terrace kits start at ₹3,900.']
  ],
  note: 'Sample tool for this demo website. Prices are examples. Our staff confirm plant choices after seeing your space.',
  cta: 'Ask for a plant list'
 }
};

module.exports = {
 look: { motif: 'spark', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'quiz', kick: 'Find your pack', title: 'Which Mirapaka pack or service fits you?',
  sub: 'Answer three quick questions and we will point you to the right packs, bag sizes or private label route from our Guntur unit.',
  points: ['22 blends and 9 single spices', '50 g pouches to 25 kg bags', 'Samples by courier in 3 days'],
  questions: [
   { q: 'Who are you buying for?', options: [['My home kitchen', 0], ['My shop or area', 1], ['My hotel or catering kitchen', 2], ['My own brand or export buyer', 3]] },
   { q: 'How much do you need in a month?', options: [['Under 5 kg', 0], ['5 to 100 kg', 1], ['100 kg to 1 tonne', 2], ['More than 1 tonne', 3]] },
   { q: 'What matters most to you?', options: [['Taste like home cooking', 0], ['Fast moving packs and good margin', 1], ['Same taste in every batch', 2], ['My recipe, my label, lot reports', 3]] }
  ],
  results: [
   ['Shop packs for your kitchen', '100 g to 500 g pouches of sambar, rasam, chilli and turmeric powder. Ask us for the nearest shop that stocks Mirapaka in your area.'],
   ['Retailer and distributor cartons', 'Mixed cartons of 50 g to 500 g packs with a printed MRP, weekly refills and dealer margin. Area rights open in coastal Andhra and Telangana.'],
   ['Hotel and caterer packs', '1 kg and 5 kg packs of biryani, curry and sambar masala, or a house blend made only for your kitchen, at a fixed monthly rate.'],
   ['Private label and export', 'Your recipe or ours, packed under your brand from 500 kg a month, or whole Teja chilli and turmeric in 25 kg bags with a lab report for each lot.']
  ],
  cta: 'Ask for samples'
 }
};

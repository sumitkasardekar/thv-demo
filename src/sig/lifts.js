module.exports = {
 look: { motif: 'stripes', shape: 'pill', divider: 'none' },
 sig: {
  type: 'quiz', kick: 'Lift finder', title: 'Which lift suits your building?',
  sub: 'Answer three quick questions about your building. We suggest the lift type our Vijayawada team fits most for buildings like yours.',
  points: ['Site survey free in Vijayawada and Guntur', 'Service centre in Auto Nagar, 24 hour breakdown call'],
  questions: [
   { q: 'What kind of building is it?', options: [['Independent house or villa', 0], ['Apartment or office', 1], ['Hospital or nursing home', 2], ['Shop, godown or factory', 3]] },
   { q: 'How many floors will the lift serve?', options: [['Ground plus 1 to 3', 0], ['Ground plus 4 to 7', 1], ['Ground plus 8 or more', 1], ['Ground plus 1 or 2, goods only', 3]] },
   { q: 'How many people or how much load per trip?', options: [['2 to 4 people', 0], ['6 to 10 people', 1], ['A stretcher or bed with attendants', 2], ['500 kg to 2 tonnes of goods', 3]] }
  ],
  results: [
   ['Home lift, MRL or hydraulic', 'Fits a small shaft or even no pit. 4 person car, 0.4 m/s, runs on single phase. Price from ₹9,50,000 fitted.'],
   ['MRL passenger lift, 6 to 10 person', 'No machine room on the terrace, gearless motor, 1 m/s with ARD for power cuts. Price from ₹14,00,000 for G+4.'],
   ['Hospital bed lift', 'Deep car for a bed and two attendants, stainless steel cabin, soft start and stop. Price from ₹19,00,000.'],
   ['Goods lift', 'Heavy platform car with collapsible gate, 500 kg to 3 tonnes, for shops, godowns and factories. Price from ₹7,50,000.']
  ],
  cta: 'Book a free site survey'
 }
};

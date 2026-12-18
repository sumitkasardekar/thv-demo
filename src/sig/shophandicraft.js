module.exports = {
 look: { motif: 'hex', shape: 'sharp', divider: 'zigzag' },
 sig: {
  type: 'quiz', kick: 'Gift finder', title: 'Find a handmade gift in a minute',
  sub: 'Tell us who it is for and we suggest pieces from the Kalaghar range.',
  points: ['Gift wrap and a note in your words', 'Delivered to any address in India'],
  questions: [
   { q: 'Who is the gift for?', options: [['A new home', 0], ['A festival or puja', 1], ['A client or colleague', 2]] },
   { q: 'What do they like?', options: [['Colour on the walls', 0], ['Brass and lamps', 1], ['Small, useful things', 2]] },
   { q: 'Your budget?', options: [['₹2,000 and above', 0], ['₹800 to ₹2,000', 1], ['Up to ₹1,000', 2]] }
  ],
  results: [
   ['Wall art or a blue pottery vase', 'A Madhubani painting or a hand-painted vase brings colour to a new home.'],
   ['Brass urli, diyas or a pooja thali', 'Shining brass pieces that are used every festival and every day.'],
   ['Marble coasters or a copper bottle', 'Neat, useful gifts that travel well and suit any desk or table.']
  ],
  note: 'Sample gift finder for this demo shop. Suggestions are examples.',
  cta: 'Ask for gift ideas'
 }
};

module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'none' },
 sig: {
  type: 'quiz', kick: 'Gift finder', title: 'Looking for a gift?',
  sub: 'Answer three quick questions and we suggest pieces from the Poonkavu range.',
  points: ['Every silver piece stamped 925 and weighed', 'Ask for a video call to see pieces live'],
  questions: [
   { q: 'Who is the gift for?', options: [['A bride or for a wedding', 0], ['Someone for daily wear', 1], ['A baby or a small child', 2]] },
   { q: 'What style do they like?', options: [['Traditional temple work', 0], ['Simple and light', 1], ['Small and safe', 2]] },
   { q: 'Your budget?', options: [['Above ₹5,000', 0], ['₹700 to ₹2,500', 1], ['₹1,000 to ₹2,000', 2]] }
  ],
  results: [
   ['Temple necklace set or mango mala', 'Gold plated silver with traditional motifs. Ask us for a video call to see the latest designs.'],
   ['Daily anklet, studs or toe rings', 'Light 925 silver pieces that can be worn every day.'],
   ['Baby bangles or anklets', 'Rounded silver pieces in a gift box, sized from birth to 6 years.']
  ],
  note: 'Sample gift finder for this demo shop. Suggestions and prices are examples.',
  cta: 'Ask for a video call'
 }
};

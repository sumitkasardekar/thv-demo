module.exports = {
 look: { motif: 'arcs', shape: 'round', divider: 'curve' },
 sig: {
  type: 'quiz', kick: 'Saree finder', title: 'Not sure which saree to pick?',
  sub: 'Answer three quick questions and we suggest a weave from the Tanaya range.',
  points: ['Suggestions from our own weavers', 'Ask for a video of any saree on WhatsApp'],
  questions: [
   { q: 'Where will you wear it?', options: [['Wedding or big function', 0], ['Office or daily wear', 1], ['Festival or puja at home', 2]] },
   { q: 'What feel do you like?', options: [['Rich and heavy', 0], ['Light and airy', 1], ['Soft with some shine', 2]] },
   { q: 'Your budget?', options: [['Above ₹8,000', 0], ['Up to ₹2,500', 1], ['₹2,500 to ₹8,000', 2]] }
  ],
  results: [
   ['Kanchipuram or Banarasi silk', 'Pure silk with a zari border and a rich pallu. Ask us for a video of the latest weaves before you order.'],
   ['Handloom cotton', 'Chettinad, Kota doria or ikat cotton. Easy to wash and comfortable through a long day.'],
   ['Soft silk or Chanderi', 'Light to drape with a gentle shine. Works for festivals, family functions and gifting.']
  ],
  note: 'Sample saree finder for this demo shop. Suggestions are examples.',
  cta: 'Ask for photos and prices'
 }
};
